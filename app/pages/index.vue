<template>
  <div class="min-h-screen bg-background">
    <!-- Hero Section -->
    <section class="py-10 lg:py-20">
      <div class="container max-w-4xl text-center">
        <div 
          ref="badgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:check" class="w-4 h-4" />
          <span>{{ $t('home.badge') }}</span>
        </div>
        <h1 
          ref="titleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          {{ $t('home.title') }}
        </h1>
        <p 
          ref="subtitleRef"
          class="mb-12 text-xl text-muted-foreground"
        >
          {{ $t('home.subtitle') }}
        </p>

        <!-- Formulario principal -->
        <div 
          ref="formRef"
          class="mx-auto max-w-2xl"
        >
          <Card>
            <CardContent class="space-y-4">
              <div>
                <label for="url" class="block mb-2 text-sm font-medium text-foreground">
                  {{ $t('home.url_label') }}
                </label>
                <Input
                  id="url"
                  v-model="formData.url"
                  type="url"
                  :placeholder="$t('home.url_placeholder')"
                  @keyup.enter="generateQR"
                />
              </div>

              <Button
                :disabled="!formData.url"
                class="w-full"
                @click="generateQR"
              >
                {{ $t('home.create_qr') }}
              </Button>

              <div class="pt-2 text-center">
                <p class="text-sm text-muted-foreground">
                  {{ $t('home.features') }}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-10 lg:py-20">
      <div class="container max-w-6xl">
        <div 
          ref="featuresTitleRef"
          class="mb-12 text-center"
        >
          <h2 class="mb-6 text-2xl font-semibold text-foreground">
            {{ $t('home.features_title') }}
          </h2>
          <p class="text-muted-foreground">
            {{ $t('home.features_subtitle') }}
          </p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div 
            ref="feature1Ref"
            class="text-center"
          >
            <div class="flex justify-center items-center mx-auto mb-4 w-12 h-12 rounded-lg bg-primary/10">
              <Icon name="lucide:zap" class="w-6 h-6 text-primary" />
            </div>
            <h3 class="mb-2 font-semibold text-foreground">{{ $t('home.feature1_title') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.feature1_desc') }}</p>
          </div>

          <div 
            ref="feature2Ref"
            class="text-center"
          >
            <div class="flex justify-center items-center mx-auto mb-4 w-12 h-12 rounded-lg bg-primary/10">
              <Icon name="lucide:download" class="w-6 h-6 text-primary" />
            </div>
            <h3 class="mb-2 font-semibold text-foreground">{{ $t('home.feature2_title') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.feature2_desc') }}</p>
          </div>

          <div 
            ref="feature3Ref"
            class="text-center"
          >
            <div class="flex justify-center items-center mx-auto mb-4 w-12 h-12 rounded-lg bg-primary/10">
              <Icon name="lucide:bar-chart-3" class="w-6 h-6 text-primary" />
            </div>
            <h3 class="mb-2 font-semibold text-foreground">{{ $t('home.feature3_title') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.feature3_desc') }}</p>
          </div>

          <div 
            ref="feature4Ref"
            class="text-center"
          >
            <div class="flex justify-center items-center mx-auto mb-4 w-12 h-12 rounded-lg bg-primary/10">
              <Icon name="lucide:edit" class="w-6 h-6 text-primary" />
            </div>
            <h3 class="mb-2 font-semibold text-foreground">{{ $t('home.feature4_title') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.feature4_desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs Section -->
    <section class="py-10 lg:py-20">
      <div class="container max-w-4xl">
        <div 
          ref="faqTitleRef"
          class="mb-16 text-center"
        >
          <h2 class="mb-6 text-4xl font-bold text-foreground">{{ $t('home.faq_title') }}</h2>
          <p class="text-xl text-muted-foreground">
            {{ $t('home.faq_subtitle') }}
          </p>
        </div>
        
        <div 
          ref="faqContentRef"
          class="mx-auto max-w-3xl"
        >
          <Accordion type="single" collapsible class="space-y-4">
            <AccordionItem value="item-1" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq1_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq1_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq2_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq2_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq3_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq3_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-4" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq4_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq4_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-5" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq5_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq5_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-6" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq6_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq6_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-7" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-medium text-left text-foreground hover:no-underline">
                {{ $t('home.faq7_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq7_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-8" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-medium text-left text-foreground hover:no-underline">
                {{ $t('home.faq8_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq8_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-9" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq9_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq9_answer') }}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-10" class="rounded-lg border bg-card border-border">
              <AccordionTrigger class="px-4 py-4 font-bold text-left text-foreground hover:no-underline">
                {{ $t('home.faq10_question') }}
              </AccordionTrigger>
              <AccordionContent class="px-4 pb-4 text-muted-foreground">
                {{ $t('home.faq10_answer') }}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { gsap } from 'gsap'
import { CSSPlugin } from 'gsap/CSSPlugin'

// Configurar SEO para la página principal
const { setHomeSEO } = useSEO()
setHomeSEO()

// Estado del formulario
const formData = ref({
  url: ''
})


// Referencias para animaciones
const badgeRef = ref()
const titleRef = ref()
const subtitleRef = ref()
const formRef = ref()
const featuresTitleRef = ref()
const feature1Ref = ref()
const feature2Ref = ref()
const feature3Ref = ref()
const feature4Ref = ref()
const faqTitleRef = ref()
const faqContentRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client')
    
    // Registrar el plugin CSS para propiedades como opacity, y, scale
    gsap.registerPlugin(CSSPlugin)
    
    // Animar badge
    if (badgeRef.value) {
      gsap.fromTo(badgeRef.value, 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
      )
    }
    
    // Animar título
    if (titleRef.value) {
      gsap.fromTo(titleRef.value,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4 }
      )
    }
    
    // Animar subtítulo
    if (subtitleRef.value) {
      gsap.fromTo(subtitleRef.value,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.6 }
      )
    }
    
    // Animar formulario
    if (formRef.value) {
      gsap.fromTo(formRef.value,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.8 }
      )
    }
    
    // Animar título de características
    if (featuresTitleRef.value) {
      gsap.fromTo(featuresTitleRef.value,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.0 }
      )
    }
    
    // Animar características
    if (feature1Ref.value) {
      gsap.fromTo(feature1Ref.value,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.2 }
      )
    }
    
    if (feature2Ref.value) {
      gsap.fromTo(feature2Ref.value,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.4 }
      )
    }
    
    if (feature3Ref.value) {
      gsap.fromTo(feature3Ref.value,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.6 }
      )
    }
    
    if (feature4Ref.value) {
      gsap.fromTo(feature4Ref.value,
        { opacity: 0, y: 30, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.8 }
      )
    }
    
    // Animar título FAQ
    if (faqTitleRef.value) {
      gsap.fromTo(faqTitleRef.value,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 2.0 }
      )
    }
    
    // Animar contenido FAQ
    if (faqContentRef.value) {
      gsap.fromTo(faqContentRef.value,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, delay: 2.2 }
      )
    }
  }
})

// Store QR
const qrStore = useQRStore()

// Analytics con consentimiento
const { trackEngagement } = useAnalytics()

// Generar código QR
const generateQR = async () => {
  if (!formData.value.url) return
  
  // Validar URL
  if (!qrStore.validateURL(formData.value.url)) {
    // Aquí podrías mostrar un mensaje de error
    console.error($t('errors.invalid_url'))
    return
  }
  
  // Track evento de generación de QR (solo si hay consentimiento)
  trackEngagement('qr_generation_started', {
    event_label: 'homepage_form',
    value: 1
  })
  
  // Navegar a la página de generación
  await navigateTo({
    path: '/qr-generator',
    query: {
      url: formData.value.url
    }
  })
}
</script>