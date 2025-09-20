<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { router } from '@inertiajs/vue3'

import Layout from '../layouts/auth.vue'
defineOptions({ layout: Layout })

const toast = useToast()

const fields = [{
    name: 'email',
    type: 'text' as const,
    label: 'Email',
    placeholder: 'Enter your email',
    required: true
}, {
    name: 'password',
    label: 'Password',
    type: 'password' as const,
    placeholder: 'Enter your password'
}, {
    name: 'remember',
    label: 'Remember me',
    type: 'checkbox' as const
}]

const schema = z.object({
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Must be at least 8 characters')
})

type Schema = z.output<typeof schema>

function onSubmit(payload: FormSubmitEvent<Schema>) {

    console.log('Submitted', payload)

    // se quiser só navegar:
    router.visit('/dashboard')

    // ou se for fazer POST antes:
    // router.post('/login', payload, {
    //     onSuccess: () => {
    //         router.visit('/dashboard')
    //     },
    // })
}
</script>

<template>
    <UAuthForm :fields="fields" :schema="schema" title="Welcome back" icon="i-lucide-lock" @submit="onSubmit">
        <template #description>
            Don't have an account? <ULink to="/signup" class="text-primary font-medium">Sign up</ULink>.
        </template>

        <template #password-hint>
            <ULink to="/" class="text-primary font-medium" tabindex="-1">Forgot password?</ULink>
        </template>

        <template #footer>
            By signing in, you agree to our <ULink to="/" class="text-primary font-medium">Terms of Service</ULink>.
        </template>
    </UAuthForm>
</template>