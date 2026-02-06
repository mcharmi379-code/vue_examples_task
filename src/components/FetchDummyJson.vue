<script>
export default{
    data()
    {
        return{
            data: ''
        }
    },
    methods:{
        async FetchProd()
        {
            const response = await fetch('https://dummyjson.com/products');
            const data = await response.json();
            console.log("data",data);
            return;
        }
    }
}
</script>
<template>
    <div>
        <button @click="FetchProd()">Fetch Product's Data</button>
    </div>
    <div>
        <table class="table table-striped">
            <thead>
                <tr>
                    <td>Title</td>
                    <td>Description</td>
                    <td>Category</td>
                    <td>price</td>
                    <td>Reviews</td>
                </tr>
            </thead>
            <tbody>
                
            </tbody>
        </table>
    </div>
</template>