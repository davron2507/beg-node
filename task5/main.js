import axios from 'axios'



async function task5(){
    try{
        let response = await axios.get("https://jsonplaceholder.typicode.com/posts/1")
        console.log('ID: ',response.data.id)
        console.log('Title: ',response.data.title)
        console.log('Body: ',response.data.body)

    } catch(err){
        console.log(err)
    }
}


task5()