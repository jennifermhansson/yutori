from string import Template
import os
import requests

print("Deploy script running...")

# Assign GitLab variables
ci_commit_ref_slug = os.environ["CI_COMMIT_REF_SLUG"]
ci_commit_ref_name = os.environ["CI_COMMIT_REF_NAME"]
ci_default_branch = os.environ["CI_DEFAULT_BRANCH"]
ci_project_name = os.environ["CI_PROJECT_NAME"]
ci_project_namespace_slug = os.environ["CI_PROJECT_NAMESPACE_SLUG"]
ci_registry_image = os.environ["CI_REGISTRY_IMAGE"]
registry_tag = os.environ["REGISTRY_TAG"]
image_tag = registry_tag

stack_name = f"{ci_project_name}-{ci_commit_ref_slug}"
# Portainer variables
PORTAINER_URL = os.environ["PORTAINER_URL"]
PORTAINER_USER = os.environ["PORTAINER_USER"]
PORTAINER_PWD = os.environ["PORTAINER_PWD"]

# Ensure token access
print("Authenticating against Portainer...")
auth_response = requests.post(
        f"{PORTAINER_URL}/auth",
        json={"Username": PORTAINER_USER, "Password": PORTAINER_PWD}
        )
auth_response.raise_for_status()
portainer_token = auth_response.json()['jwt']
print(f"Success. Token lenght: {len(portainer_token)}")

# Endpoint ID
print("Finding endpoint id...")
headers = {"Authorization": f"Bearer {portainer_token}"}
endpoints_response = requests.get(
        f"{PORTAINER_URL}/endpoints",
        headers=headers
        )
endpoints_response.raise_for_status()
endpoints = endpoints_response.json()

endpoint_id = None
for endpoint in endpoints:
    if endpoint["Name"] == 'local-swarm':
        endpoint_id = endpoint["Id"]
        break

if endpoint_id is None:
    raise RuntimeError("No endpoint found!")
print(f"Found endpoint local-swarm: ({endpoint_id})")
swarm_response = requests.get(
        f"{PORTAINER_URL}/endpoints/{endpoint_id}/docker/swarm",
        headers=headers
        )

# Swarm ID
swarm_response.raise_for_status()
swarm_id = swarm_response.json()["ID"]
print(f"Found swarm id: ({swarm_id})")

# Substitute in docker compose
with open("docker-compose.prod.yml") as compose_file:
    compose_content = Template(compose_file.read()).substitute(
            CI_REGISTRY_IMAGE=ci_registry_image,
            IMAGE_TAG=image_tag,
            STACK_NAME=stack_name,
            DATABASE_URL=os.environ["DATABASE_URL"],
            AUTH0_DOMAIN=os.environ["AUTH0_DOMAIN"],
            AUTH0_AUDIENCE=os.environ["AUTH0_AUDIENCE"],
            )

# Check if stack exists
stacks_response = requests.get(
        f"{PORTAINER_URL}/stacks",
        headers=headers
        )
stacks_response.raise_for_status()
stacks = stacks_response.json()

stack_id = None
for stack in stacks:
    if stack["Name"] == stack_name and stack["EndpointId"] == endpoint_id:
        stack_id = stack["Id"]
        break
print(f"Stack found: {stack_id is not None} ({stack_id})")

# Create stack
if stack_id is None:
    url = f"{PORTAINER_URL}/stacks/create/swarm/file?endpointId={endpoint_id}"
    stack_post = requests.post(
            url,
            headers=headers,
            data={
                "Name": stack_name,
                "SwarmID": swarm_id
                },
            files={"file": ("docker-compose.prod.yml", compose_content)},
            )
    stack_post.raise_for_status()
    print(f"Stack created! Name: {stack_name}")
# Update stack
else:
    stack_put = requests.put(
            f"{PORTAINER_URL}/stacks/{stack_id}?endpointId={endpoint_id}",
            headers=headers,
            json={
                "prune": True,
                "RepullImageAndRedeploy": True,
                "stackFileContent": compose_content,
                }
            )
    stack_put.raise_for_status()
    print(f"Stack updated! Name: {stack_name}")
