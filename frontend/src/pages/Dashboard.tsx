import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { HealthOverviewContainer } from "../features/daily-check-in/components/HealthOverviewContainer";
import QuoteContainer from "../features/daily-check-in/components/QuoteContainer";
import { Badge, Center, Divider, Loader, Stack, Title } from "@mantine/core";
import { Icons } from "../components/ui/iconsLibrary";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading, user } =
    useAuthenticatedUser();

  if (isLoading) return <Loader color="var(--color-focus)" />;

  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <>
      <Center>
        <p>BR Logo</p>
        <Icons.Bird />
      </Center>

      <Stack gap={"md"}>
        <Center>
          <Title>My page</Title>
        </Center>

        <Center>
          <Badge>{user?.name}</Badge>
        </Center>
        <Divider m={"md"} size={"sm"} label={"Welcome back!"} />

        <HealthOverviewContainer accessToken={accessToken} />
        <QuoteContainer />
      </Stack>
    </>
  );
}
