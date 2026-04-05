import { render } from "../config/viewEngine.js";
import * as model from "../models/mahasiswaModel.js"; // Import model database

export const home = async (c) => {
  const dataMahasiswa = await model.getAll(); 
  const total = dataMahasiswa.length; 

  const html = await render("home", {
    title: "Dashboard Bun MVC",
    totalMhs: total, 
    mahasiswa: dataMahasiswa 
  }, c);
  
  return c.html(html);
};