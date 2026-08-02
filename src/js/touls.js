import Handlebars from "handlebars";
import { products } from "./data";
import toulsListTemplate from "bundle-text:../templates/touls.hbs";
const toulsContainer = document.querySelector("[data-container]");

const toulsTemplate = Handlebars.compile(toulsListTemplate);

const toulsMurkup = toulsTemplate(products);

toulsContainer.innerHTML = toulsMurkup;
//hhhh
