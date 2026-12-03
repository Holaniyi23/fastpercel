import { Seo } from '@/components/common/Seo';
import { Hero } from '@/components/home/Hero';
import {
  CtaBand,
  ServicesPreview,
  StatsBar,
  StepsPreview,
  Testimonials,
} from '@/components/home/HomeSections';

export default function HomePage() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <ServicesPreview />
      <StatsBar />
      <StepsPreview />
      <Testimonials />
      <CtaBand />
    </>
  );
}