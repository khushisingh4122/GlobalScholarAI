"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function EntityCard({
  href,
  title,
  subtitle,
  meta,
  footer,
}: {
  href: string;
  title: string;
  subtitle: string;
  meta?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <Link href={href}>
        <Card className="group surface-hover h-full">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="line-clamp-2 text-base leading-snug group-hover:text-primary">
                {title}
              </CardTitle>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </CardHeader>
          {(meta || footer) && (
            <CardContent className="space-y-2">
              {meta}
              {footer}
            </CardContent>
          )}
        </Card>
      </Link>
    </motion.div>
  );
}
