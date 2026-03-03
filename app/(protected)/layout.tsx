"use client";
import { ReactNode, useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

type Props = { children: ReactNode };

const ProtectedLayout = ({ children }: Props) => {
  const { user } = useAuth();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // On attend que AuthProvider initialise `user`
    if (user === null) {
      router.replace("/login");
    } else {
      setChecked(true);
    }
  }, [user, router]);

  if (!checked) return null; // ou un loader

  return <>{children}</>;
};

export default ProtectedLayout;