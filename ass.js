//1


/*const path=require("node:path")
function logfile_and_dir()
{
    console.log({File:__filename,Dir:__dirname})
}
logfile_and_dir();*/


//2

/*const path=require("node:path")
const filepath="/user/files/report.pdf"
function namefile(filepath)
{
    console.log(path.basename(filepath));
    
}
namefile(filepath)*/

//3

/*const path=require("node:path")
function buildpath()
{
    console.log(path.posix.format({ dir: "/folder", name: "app", ext: ".js"}));
}
buildpath();*/

//4


/*const path=require("node:path")
const filepath="/docs/readme.md"
function logext()
{
    console.log(path.extname(filepath));
    
}
logext();*/



//5

/*const path=require("node:path")
const filepath="/home/app/main.js"
function lognameandext()
{
    const parsed=path.parse(filepath)
    console.log({Name:parsed.name,Ext:parsed.ext});   
}
lognameandext();*/



//6

/*const path=require("node:path")
const filepath="/home/user/file.txt"

function checked()
{
    console.log(path.isAbsolute(filepath));
    
}
checked();*/

//7

/*const path=require("node:path")
const filepath=["src","components", "App.js"]
function joins()
{
    console.log(path.posix.join(...filepath));
    
}
joins();*/


//7&
/*const path=require("node:path")
function join1(...segment)
{
    console.log(path.posix.join(...segment));   
}
join1("src","components", "App.js")*/


//8

/*const path=require("node:path")
const filepath="./index.js"
function logresolve()
{
    console.log(path.resolve(filepath));
    
}
logresolve();*/



//9
/*const path=require("node:path")
const filepath1="/folder1"
const filepath2="folder2/file.txt"
function joins()
{
    console.log(path.posix.join(filepath1,filepath2))
}
joins();*/


//10


/*const fs=require("node:fs")
const path=require("node:path")
const filepath="/path/to/file.txt"
function deletefile()
{
    fs.unlink(filepath,(error)=>
    {
        if(error)
        {
            console.log({error});
        }
        else
        {
            console.log("The file.txt is deleted");
            
        }
    })
}
deletefile();*/


//11


/*const fs=require("node:fs")
const path=require("node:path")
const filepath="./folder1"

try {
    fs.mkdirSync(filepath)
    console.log("Success");
    
} catch (error) {
    console.log({error});
    
}*/


//12

/*const {EventEmitter}=require("node:events")
const event=new EventEmitter();

event.on("start",()=>
{
    console.log("Welcome event triggered!");  
})
event.emit("start")*/



//13

/*const {EventEmitter}=require("node:events")
const event=new EventEmitter();
event.on("login",(name)=>
{
    console.log(`User logged in:${name}`);
})
event.emit("login","Ahmed")*/


//14

/*const fs=require("node:fs")
const path=require("node:path")
const filepath=path.resolve("./notes.txt")

const result=fs.readFileSync(filepath,{encoding:"utf-8"})
console.log(result);*/


//15

/*const fs=require("node:fs")
const path=require("node:path")
const filepath=path.resolve("./async.txt")

fs.writeFile(filepath,"Async save",{flag:"w"},(error)=>
{
    if(error)
    {
        console.log("fail");
    }
    else
    {
        console.log("Done");

    }
})*/




//16

/*const fs=require("node:fs")
const path=require("node:path")
const filepath=path.resolve("./notes.txt")
if(fs.existsSync(filepath))
{
    console.log("true");
    
}
else
{
    console.log("not exist");
    
}*/



//17


/*const os = require("node:os");

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());*/







