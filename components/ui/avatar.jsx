"use client";

import * as React from "react";
import { Avatar as AvatarPrimitive, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

const Avatar = React.forwardRef(({ className, ...props }, ref) => (
  <AvatarPrimitive ref={ref} className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`} {...props} />
));
Avatar.displayName = "Avatar";

export { Avatar, AvatarImage, AvatarFallback };
