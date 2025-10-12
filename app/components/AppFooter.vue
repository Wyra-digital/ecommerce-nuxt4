<template>
  <footer class="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container flex flex-col gap-4 justify-between items-center py-8 max-w-screen-2xl text-center lg:py-4 lg:flex-row lg:text-left">
      <!-- Left side - Copyright and links -->
      <div class="flex flex-col gap-4 items-center text-sm lg:flex-row text-muted-foreground">
        <span>Copyright © {{ new Date().getFullYear() }} ulink.id</span>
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

      <!-- Right side - Powered by -->
      <div class="flex items-center space-x-2 text-sm text-center text-muted-foreground">
        <span>Powered by</span>
        <NuxtLink 
          to="https://unfiniti.solutions" 
          target="_blank" 
          rel="noopener noreferrer"
          class="font-semibold transition-colors hover:text-foreground/80"
        >
          Unfiniti Solutions
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Definir nombre del componente
defineOptions({
  name: 'AppFooter'
})
</script>
