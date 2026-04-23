import os
import requests

print("Delete script running...")

# Assign GitLab variables
ci_commit_ref_slug = os.environ["CI_COMMIT_REF_SLUG"]
ci_commit_ref_name = os.environ["CI_COMMIT_REF_NAME"]
ci_default_branch = os.environ["CI_DEFAULT_BRANCH"]
ci_project_name = os.environ["CI_PROJECT_NAME"]
ci_project_namespace_slug = os.environ["CI_PROJECT_NAMESPACE_SLUG"]

stack_name = (
        f"{ci_project_namespace_slug}-{ci_project_name}-{ci_commit_ref_slug}"
        )
if ci_commit_ref_name == ci_default_branch:
    raise RuntimeError("Cannot delete main stack!")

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
if stack_id is None:
    raise RuntimeError(f"Stack {stack_name} not found, nothing to delete.")

# Delete stack
print(f"About to nuke stack: {stack_name} with ID: {stack_id}")
stack_delete = requests.delete(
        f"{PORTAINER_URL}/stacks/{stack_id}?endpointId={endpoint_id}",
        headers=headers
        )
stack_delete.raise_for_status()
print(f"Stack {stack_name} with ID {stack_id} deleted.")
