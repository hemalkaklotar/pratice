

<template>
  <form @submit="onSubmit">
        <AddressForm />
  </form>
  <button @click="handleClick()">default</button>
</template>

<script setup>
import * as yup from 'yup';
import { useForm } from 'vee-validate';
import AddressForm from './AddressForn.vue';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  city: yup.string().required('City is required'),
});

const { handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    name: '',
    city: '',
  },
});

const handleClick = () =>{
    resetForm({
        values:{
            name:'hemal'
        }
    })
}
const onSubmit = handleSubmit((values) => {
  console.log(values);
});
</script>