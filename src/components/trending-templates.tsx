import { templates } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TemplateCard from "./template-card";

export default function TrendingTemplates() {
  const trendingTemplates = templates.slice(0, 5);

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {trendingTemplates.map((template) => (
          <CarouselItem key={template.id} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <TemplateCard template={template} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
