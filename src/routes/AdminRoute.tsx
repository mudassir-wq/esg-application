// import { useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";
// import type { RootState } from "../app/store";
// import type { JSX } from "react";

// export default function AdminRoute({ children }: { children: JSX.Element }) {
//   const user = useSelector((state: RootState) => state.auth.user);

//   if (!user) return <Navigate to="/login" />;
//   if (user.role !== "admin") return <h2>Access Denied</h2>; // lowercase

//   return children;
// }

import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../app/store";
import type { JSX } from "react";

export default function AdminRoute({ children }: { children: JSX.Element }) {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) return <Navigate to="/login" replace />; // not logged in → go to login
  if (user.role !== "admin") return <h2>Access Denied</h2>; // not admin → show message

  return children; // user is admin → allow access
}

