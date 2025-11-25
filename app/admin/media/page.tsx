"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Check } from "lucide-react";
import ImageUpload from "@/components/ui/image-upload";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export default function AdminMediaPage() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const handleUpload = (url: string) => {
    setUploadedImages((prev) => [...prev, url]);
    toast.success("Upload thành công!");
  };

  const handleRemove = (url: string) => {
    setUploadedImages((prev) => prev.filter((item) => item !== url));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    toast.success("Đã copy URL vào clipboard");
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="container mx-auto py-10 max-w-4xl">
      <Toaster />
      <h1 className="text-3xl font-bold mb-8">Quản lý Media (Admin)</h1>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upload Ảnh Mới</CardTitle>
            <CardDescription>
              Tải ảnh lên Cloudinary để lấy URL sử dụng cho data seeding.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ImageUpload
              value={uploadedImages}
              onChange={handleUpload}
              onRemove={handleRemove}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Danh sách URL ({uploadedImages.length})</CardTitle>
            <CardDescription>
              Copy các đường dẫn bên dưới để dán vào database/seed file.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {uploadedImages.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                Chưa có ảnh nào được tải lên
              </div>
            ) : (
              uploadedImages.map((url, index) => (
                <div key={index} className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Ảnh {index + 1}
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      value={url}
                      readOnly
                      className="bg-muted/50 font-mono text-xs"
                    />
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => copyToClipboard(url)}
                    >
                      {copied === url ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
