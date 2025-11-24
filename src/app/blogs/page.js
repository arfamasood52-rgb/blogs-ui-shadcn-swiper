// import React from "react";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// export default function page() {
//   return (
//     <div className="p-10 bg-amber-200 min-h-screen">
//       <Button className="mb-5">Add Blog</Button>

//       <Card className="w-[300px] shadow-md">
//         <CardHeader>
//           <CardTitle>Blog 1</CardTitle>
//           <CardDescription>this is blog number 1</CardDescription>
//         </CardHeader>
//         <CardFooter className="flex justify-between">
//           <Button variant="outline" className="w-[48%]">
//             Edit
//           </Button>
//           <Button variant="destructive" className="w-[48%] bg-red-600">
//             Delete
//           </Button>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// }
"use client"
import BlogCard from "@/components/BlogCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

export default function Page() {
  return (
    <div className="p-10 bg-amber-200 min-h-screen">
      <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="mb-5 bg-black text-white" variant="outline">Add Blog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Blog</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" defaultValue="Enter title" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Description</Label>
              <Input id="username-1" name="username" defaultValue="Enter description" />
            </div>
          </div>
          <DialogFooter>
            <Button className="w-full" type="submit">Add</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
    <Swiper
        slidesPerView={2} 
        spaceBetween={30}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <BlogCard title="Blog 1" desc="This is blog number 1" />
        </SwiperSlide>
        <SwiperSlide>
          <BlogCard title="Blog 2" desc="This is blog number 2" />
        </SwiperSlide>
        <SwiperSlide>
          <BlogCard title="Blog 3" desc="This is blog number 3" />
        </SwiperSlide>
        <SwiperSlide>
          <BlogCard title="Blog 4" desc="This is blog number 4" />
        </SwiperSlide>
        <SwiperSlide>
          <BlogCard title="Blog 5" desc="This is blog number 5" />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}
  // <div className="grid grid-cols-4 gap-6">
  //       <BlogCard title="Blog 1" desc="This is blog number 1" />
  //       <BlogCard title="Blog 2" desc="This is blog number 2" />
  //       <BlogCard title="Blog 3" desc="This is blog number 3" />
  //       <BlogCard title="Blog 4" desc="This is blog number 4" />
  //       <BlogCard title="Blog 5" desc="This is blog number 5" />
  //     </div>
  //   </div>
