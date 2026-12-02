import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-2xl border border-stone-200 bg-white text-stone-900 shadow-sm dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100", className)} {...props} />
));
Card.displayName = "Card";

const CardHeader = ({ className, ...props }) => <div className={cn("flex flex-col space-y-1.5 p-5", className)} {...props} />;
const CardTitle = ({ className, ...props }) => <h3 className={cn("font-semibold leading-none tracking-tight", className)} {...props} />;
const CardDescription = ({ className, ...props }) => <p className={cn("text-sm text-stone-500 dark:text-stone-400", className)} {...props} />;
const CardContent = ({ className, ...props }) => <div className={cn("p-5 pt-0", className)} {...props} />;
const CardFooter = ({ className, ...props }) => <div className={cn("flex items-center p-5 pt-0", className)} {...props} />;

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
