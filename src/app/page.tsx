"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLikes } from "@/hooks/useLikes";
import { AuthSection } from "@/components/AuthSection";
import { LoginPrompt } from "@/components/LoginPrompt";
import { LikesManager } from "@/components/LikesManager";
import { Loader } from "@/components/ui/Loader";
import TutorialModal from "@/components/TutorialModal";

export default function HomePage() {
  const { user, isAuthenticated, isAuthLoading, logout } = useAuth();
  const { likes, setLikes, fetchAllLikes, isFetchingLikes } = useLikes();

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllLikes();
    }
  }, [isAuthenticated, fetchAllLikes]);

  const renderContent = () => {
    if (isAuthLoading) {
      return <Loader message="Authenticating..." />;
    }
    if (!isAuthenticated) {
      return <LoginPrompt />;
    }
    if (isFetchingLikes) {
      return (
        <Loader
          message="Loading your likes..."
          subMessage="This may take a moment if you have many."
        />
      );
    }
    return <LikesManager likes={likes} onUnlikeSuccess={setLikes} />;
  };

  return (
    <div className="flex max-h-dvh flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-gray-300 p-4">
        <h1 className="text-2xl">Soundcloud Bulk Unliker</h1>

        <AuthSection
          user={user}
          isAuthenticated={isAuthenticated}
          onLogout={logout}
        />
      </header>

      <main className="flex flex-1 flex-col">{renderContent()}</main>

      <TutorialModal />
    </div>
  );
}
