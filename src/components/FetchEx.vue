<script>
import { RouterLink, RouterView } from 'vue-router'
export default{
    data()
    {
        return{
            img : ''
        }
    },
    methods: {
        async fetchadata()
        {
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            console.log("res",response);
            const data = await response.json();
            this.img = data.message;
            console.log("daataa",this.img);
            // this.img = response['url'];
            // console.log()
            // console.log("img",this.img);


        }
    }
}
</script>
<style>
    .img-view{
        height: 100px;
        width: 100px;
    }
</style>
<template>
        <button @click="fetchadata()">Fetch Data</button>
        <br> 
        <br>
        <img v-if="img" :src="img" class="img-view"></img>


        <RouterLink to="/products">Products</RouterLink>
</template>