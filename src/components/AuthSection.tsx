import type { SoundCloudUser } from "@/lib/types";
import { Button } from "./ui/Button";

interface AuthSectionProps {
  user: SoundCloudUser | null;
  isAuthenticated: boolean;
  onLogout: () => void;
}

export function AuthSection({
  user,
  isAuthenticated,
  onLogout,
}: AuthSectionProps) {
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-gray-600">
        Logged in as <strong className="font-medium">{user.username}</strong>
      </span>
      <Button onClick={onLogout}>Logout</Button>
    </div>
  );
}
