<script setup>
import { onMounted } from 'vue'
import SiteHeader from '@/app/layouts/components/SiteHeader.vue'
import SiteFooter from '@/app/layouts/components/SiteFooter.vue'
import HomeHero from '@/domains/home/sections/HomeHero.vue'
import GalleryCategories from '@/domains/home/sections/GalleryCategories.vue'
import PhotoBanner from '@/shared/ui/PhotoBanner.vue'
import AboutSection from '@/domains/home/sections/AboutSection.vue'
import ServicesSection from '@/domains/home/sections/ServicesSection.vue'
import ContactSection from '@/domains/contact/sections/ContactSection.vue'
import { siteConfig } from '@/app/config/siteConfig'

onMounted(() => {
  document.title = `${siteConfig.name} — ${siteConfig.tagline}`
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', siteConfig.heroSubtitle)
})
</script>

<template>
  <SiteHeader />
  <main id="main-content">
    <HomeHero />
    <GalleryCategories />
    <PhotoBanner
      src="/images/site/memory-banner.webp"
      src-set="/images/site/memory-banner-768.webp 768w, /images/site/memory-banner.webp 1376w"
      alt="White curtain moving in the breeze beside an open window and an empty chair"
      quote="A photograph is a memory we choose not to let go."
      attribution="On memory"
    />
    <AboutSection />
    <ServicesSection />
    <PhotoBanner
      src="/images/site/light-banner.webp"
      src-set="/images/site/light-banner-768.webp 768w, /images/site/light-banner.webp 1376w"
      alt="Calm sea horizon beneath low clouds, with a distant figure standing on the rocks"
      quote="I wait for the light as if for someone I love to arrive."
      attribution="On the process"
    />
    <ContactSection />
  </main>
  <SiteFooter />
</template>
