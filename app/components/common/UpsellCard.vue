<template>
  <Card>
    <CardHeader class="pb-4 text-center">
      <div class="flex justify-center items-center mx-auto mb-4 w-12 h-12 rounded-full bg-primary/10">
        <Icon name="lucide:zap" class="w-6 h-6 text-primary" />
      </div>
      <CardTitle class="text-xl text-foreground">¿Quieres más control?</CardTitle>
      <CardDescription class="text-muted-foreground">
        Regístrate gratis para desbloquear funcionalidades avanzadas
      </CardDescription>
    </CardHeader>
    
    <CardContent class="space-y-4">
      <!-- Beneficios -->
      <div class="space-y-3">
        <div class="flex items-center space-x-3">
          <div class="flex justify-center items-center w-5 h-5 rounded-full bg-primary/10">
            <Icon name="lucide:check" class="w-3 h-3 text-primary" />
          </div>
          <span class="text-sm text-foreground">Ve estadísticas de escaneos en tiempo real</span>
        </div>
        
        <div class="flex items-center space-x-3">
          <div class="flex justify-center items-center w-5 h-5 rounded-full bg-primary/10">
            <Icon name="lucide:check" class="w-3 h-3 text-primary" />
          </div>
          <span class="text-sm text-foreground">Edita la URL sin cambiar el código</span>
        </div>
        
        <div class="flex items-center space-x-3">
          <div class="flex justify-center items-center w-5 h-5 rounded-full bg-primary/10">
            <Icon name="lucide:check" class="w-3 h-3 text-primary" />
          </div>
          <span class="text-sm text-foreground">Guarda todos tus QR en un lugar</span>
        </div>
        
        <div class="flex items-center space-x-3">
          <div class="flex justify-center items-center w-5 h-5 rounded-full bg-primary/10">
            <Icon name="lucide:check" class="w-3 h-3 text-primary" />
          </div>
          <span class="text-sm text-foreground">Recibe notificaciones de escaneos</span>
        </div>
      </div>
      
      <!-- Botones de acción -->
      <div class="pt-4 space-y-3">
        <Button 
          class="w-full"
          @click="handleRegister"
        >
          Registrarse gratis
        </Button>
        
        <Button 
          v-if="showTransfer && isAuthenticated"
          variant="outline"
          class="w-full"
          @click="handleTransfer"
        >
          Guardar este QR
        </Button>
      </div>
      
      <!-- Texto de confianza -->
      <div class="pt-2 text-center">
        <p class="text-xs text-muted-foreground">
          Sin spam • Cancelar cuando quieras • 100% gratis
        </p>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useQRTransfer } from '~/composables/useQRTransfer'
import type { UpsellCardProps, UpsellCardEmits } from '~/types/qr'

// Props
const props = withDefaults(defineProps<UpsellCardProps>(), {
  qrCode: '',
  showContinue: true,
  showTransfer: true
})

// Emits
const emit = defineEmits<UpsellCardEmits>()

// Composables
const { transferQR, isAuthenticated } = useQRTransfer()

// Handlers
const handleRegister = () => {
  emit('register')
}

const handleTransfer = async () => {
  if (!props.qrCode) return
  
  try {
    const result = await transferQR(props.qrCode)
    emit('transfer', result.success)
  } catch (error) {
    console.error('Error en transfer:', error)
    emit('transfer', false)
  }
}
</script>
