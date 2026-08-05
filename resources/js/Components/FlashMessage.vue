<template>

</template>

<script setup>
    import { usePage } from '@inertiajs/vue3'
    import Swal from 'sweetalert2'
    import { watch } from 'vue'

    const page = usePage();

    watch(
        () => page.props.flash,
        (flash) => {
            if (flash.success) {
                Swal.fire({
                    title: 'Success!',
                    text: flash.success,
                    icon: 'success',
                    confirmButtonText: 'OK'
                })
            }
            if (flash.error) {
                Swal.fire({
                    title: 'Error!',
                    text: flash.error,
                    icon: 'error',
                    confirmButtonText: 'OK'
                })
            }
        },
        { deep: true, immediate: true }
    )
</script>