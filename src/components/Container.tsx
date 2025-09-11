import { PropsWithChildren } from "react";

export default function Container({ children }: PropsWithChildren) {
  return <div className="max-w-5xl mx-auto w-full px-4">{children}</div>;
}


