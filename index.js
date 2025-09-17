const express=require("express")
const app=express();
const path=require("path");
const fs=require("fs"); 

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get('/',function(req,res){
    fs.readdir(`./files`,function(err,files){
        res.render("index", { files: files });
    })  
})

app.get('/file/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
        res.render('show',{filedata: filedata , filename:req.params.filename})
    })  
})

app.get('/edit/:filename',function(req,res){
    res.render('edit',{filename:req.params.filename});  
})

app.post('/edit',function(req,res){
    fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new.split(' ').join('')}.txt`,function(err){
        res.redirect("/");
    });
})

app.get('/delete/:filename',function(req,res){
    fs.unlink(`./files/${req.params.filename}`,function(err){
        if(err){
            return res.send("Error: File not found");
        }
        res.redirect("/");
    })  
})


app.post('/create',function(req,res){
    // if (!req.body.title) {
    //     return res.send("Error: Title is required");
    // }
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,function(err){
        res.redirect("/");
    })  
})


app.listen(3000, () => { 
    console.log("Server is running on http://localhost:3000");
});
