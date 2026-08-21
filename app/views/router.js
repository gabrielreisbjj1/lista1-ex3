const express = require("express");
const router = express.Router();

router.get("/", (req, res)=>{
    res.render("pages/index",{"retorno":null,"valores":{"salario":""}});
});


router.post("/classificar", (req, res)=>{


    let salarioBase = parseFloat(req.body.salario); 
    let percentual = 0;


   if (salarioBase <= 1400) {
        percentual = 15;
    } else if (salarioBase <= 4500) {
        percentual = 10;
    } else if (salarioBase <= 10000) {
        percentual = 7.5;
    } else {
        percentual = 5;
    }


    let valorAumento = salarioBase * (percentual / 100);
    let novoSalario = salarioBase + valorAumento;

    
    let objJson = {"salarioAntes": salarioBase.toFixed(2),"percentual": percentual.toFixed(2),"valorAumento": valorAumento.toFixed(2),"novoSalario": novoSalario.toFixed(2)};


    res.render("pages/index", { "retorno": objJson, "valores": { "salario": salarioBase } });
});


module.exports = router;