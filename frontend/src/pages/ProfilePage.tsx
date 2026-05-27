import { Avatar } from "@mantine/core";
import LogoutButton from "../components/LogoutButton";
import DarkMode from "../components/ui/DarkMode";
import { Icons } from "../components/ui/iconsLibrary";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

export const Profile = () => {
  const { user } = useAuthenticatedUser();

  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-3xl flex-col gap-6 px-4 py-10">
      <section className="rounded-[var(--container-border-radius)] border border-[var(--card-border)] bg-[var(--card-bg)] p-8 shadow-[var(--shadow-soft)]">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--container-bg)] text-[var(--icon-color)]">
            {user?.picture ? (
              <Avatar
                src={user.picture}
                size={80}
              />
            ) : (
              <Icons.Profile size={40} />
            )}
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-[var(--text-main-color)]">
              Your Profile
            </h1>

            <p className="text-[var(--text-muted-color)]">
              Manage your account settings and preferences.
            </p>
          </div>

          <div className="w-full max-w-md rounded-[var(--card-border-radius)] border border-[var(--container-border)] bg-[var(--container-bg)] p-6 text-left">
            <div className="flex min-w-0 flex-col gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text-muted-color)]">
                  Nickname
                </p>

                <p className="break-words text-lg font-semibold text-[var(--text-main-color)]">
                  {user?.nickname || "No nickname"}
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text-muted-color)]">
                  Email
                </p>

                <p className="break-words text-lg font-semibold text-[var(--text-main-color)]">
                  {user?.email || "No email"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <DarkMode />
            <LogoutButton />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
