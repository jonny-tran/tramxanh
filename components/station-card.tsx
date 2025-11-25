"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  AlertCircle,
  CheckCircle2,
  Navigation,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

import { Station } from "@/types";

interface StationCardProps {
  station: Station;
}

export function StationCard({ station }: StationCardProps) {
  const isRed = station.status === "RED";
  const firstImage = station.imageUrl;
  const firstContact =
    station.contacts && station.contacts.length > 0
      ? station.contacts[0]
      : null;

  return (
    <Card
      className={cn(
        "overflow-hidden transition-all hover:shadow-lg",
        isRed
          ? "border-red-500/50 bg-red-50/50 dark:bg-red-950/20 dark:border-red-500/30"
          : "border-green-500/50 bg-green-50/50 dark:bg-green-950/20 dark:border-green-500/30"
      )}
    >
      {/* Ảnh cover */}
      {firstImage ? (
        <AspectRatio ratio={16 / 9} className="overflow-hidden">
          <Image
            src={firstImage}
            alt={station.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </AspectRatio>
      ) : (
        <AspectRatio
          ratio={16 / 9}
          className="bg-muted flex items-center justify-center"
        >
          <MapPin className="size-12 text-muted-foreground/50" />
        </AspectRatio>
      )}

      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl font-bold line-clamp-2">
            {station.name}
          </CardTitle>
          <Badge
            variant={isRed ? "destructive" : "secondary"}
            className={cn(
              "shrink-0",
              isRed ? "bg-red-600 text-white" : "bg-green-600 text-white"
            )}
          >
            {isRed ? (
              <>
                <AlertCircle className="size-3" />
                Cần hỗ trợ
              </>
            ) : (
              <>
                <CheckCircle2 className="size-3" />
                Đã đủ
              </>
            )}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Địa chỉ */}
        <div className="flex items-start gap-2">
          <MapPin className="size-4 mt-0.5 text-muted-foreground shrink-0" />
          <p className="text-sm text-muted-foreground line-clamp-2">
            {station.addressDetail}
          </p>
        </div>

        {/* Người liên hệ */}
        {firstContact && (
          <div className="flex items-center gap-2">
            <Phone className="size-4 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{firstContact.name}</p>
              {firstContact.jobTitle && (
                <p className="text-xs text-muted-foreground">
                  {firstContact.jobTitle}
                </p>
              )}
              <a
                href={`tel:${firstContact.phoneNumber}`}
                className="text-sm text-primary hover:underline"
              >
                {firstContact.phoneNumber}
              </a>
            </div>
          </div>
        )}

        {/* Vật phẩm cần thiết */}
        {station.suppliesNeeds && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">
              Vật phẩm cần thiết:
            </p>
            <p className="text-sm line-clamp-2">{station.suppliesNeeds}</p>
          </div>
        )}

        {/* Danh sách supplies nếu có */}
        {station.supplies && station.supplies.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Tình trạng vật phẩm:
            </p>
            <div className="space-y-1">
              {station.supplies.slice(0, 3).map((supply, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <span>{supply.type.name}</span>
                  <Badge
                    variant={
                      supply.status === "CRITICAL" ? "destructive" : "outline"
                    }
                    className="text-xs"
                  >
                    {supply.status === "CRITICAL" ? "Thiếu" : "Đủ"}
                  </Badge>
                </div>
              ))}
              {station.supplies.length > 3 && (
                <p className="text-xs text-muted-foreground">
                  +{station.supplies.length - 3} loại khác
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>

      {station.googleMapLink && (
        <CardFooter>
          <Button
            asChild
            variant={isRed ? "destructive" : "default"}
            className="w-full"
          >
            <Link
              href={station.googleMapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="size-4" />
              Chỉ đường
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export function StationCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <AspectRatio ratio={16 / 9}>
        <Skeleton className="h-full w-full" />
      </AspectRatio>
      <CardHeader>
        <div className="flex justify-between gap-2">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-6 w-20" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Skeleton className="size-4 shrink-0" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="size-4 shrink-0" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      </CardContent>
      <CardFooter>
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
}
