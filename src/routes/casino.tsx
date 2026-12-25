import { createFileRoute, redirect } from "@tanstack/react-router";

// The imported casino lobby lives at "/", and the other imported pages link to it as /casino.
export const Route = createFileRoute("/casino")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
