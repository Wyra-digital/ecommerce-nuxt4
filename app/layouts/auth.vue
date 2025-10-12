<template>
  <div class="flex justify-center items-center w-full min-h-screen lg:h-screen">

      <div class="grid grid-cols-1 gap-4 items-center p-5 w-screen h-screen sm:gap-10 lg:grid-cols-2 lg:gap-20 lg:p-10">
        <!-- Left side -->
        <div class="flex flex-col justify-between items-center w-full h-full">
          <!-- Header-->
            <div class="flex justify-between items-center w-full">
              <NuxtLink to="/" class="text-xl font-bold text-primary">
                Ulink.id
              </NuxtLink>

              <ClientOnly>
                    <Button
                      variant="ghost"
                      size="icon"
                      as="NuxtLink"
                      to="/"
                      class="lg:hidden"
                    >
                      <Icon name="lucide:x" />
                    </Button>
                <template #fallback>
                  <div class="size-9 lg:hidden" />
                </template>
              </ClientOnly>
            </div>

          <!-- Content-->
          <slot />

          <!-- Footer-->
          <div class="flex flex-col gap-4 justify-between items-center w-full lg:flex-row">
            <span>© {{ new Date().getFullYear() }} ulink.id</span>
            <div class="items-center space-x-4 md:flex">
              <NuxtLink to="/legal/privacy" class="transition-colors hover:text-foreground/80">
                Privacidad
              </NuxtLink>
              <NuxtLink to="/legal/cookies" class="transition-colors hover:text-foreground/80">
                Cookies
              </NuxtLink>
              <NuxtLink to="/legal/terms" class="transition-colors hover:text-foreground/80">
                Términos
              </NuxtLink>
            </div>
          </div>
        </div>
        <!-- Right side -->
        <div class="hidden overflow-hidden w-full h-full rounded-lg lg:block">
          <NuxtImg 
            src="https://images.unsplash.com/photo-1535083252457-6080fe29be45?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Auth background"
            class="object-cover object-center w-full h-full"
          />
        </div>
      </div>    
  </div>
</template>
<script setup lang="ts">  
</script>