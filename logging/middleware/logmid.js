async function Log(stack,level,package,message){
    const payload={
        stack,
        level,
        package,
        message,
        time:new Date()
    };
    try{
        const res=await fetch("http://localhost:4000/api/log",{
            method:"post",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(payload)
        })
        const data=await res.text()
        console.log("server message:",data)
    }catch(error){
        console.log("Log error",error)
    }
}
module.exports=Log;