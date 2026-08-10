// ═══════════════════════════════════
// DATA
// ═══════════════════════════════════
const DATA = {"resultados":[{"sucursal":"Brisas del Golf","ingrediente_id":"harina","nombre":"Harina 00","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 25 kg","formato_size":25.0,"perecedero":"No","consumo_promedio":289.0,"proyeccion":288.4,"stock_actual":45.0,"necesidad_neta":243.4,"formatos_necesarios":10,"formatos_pedidos":10,"alerta":"OK","diff_formatos":0,"historico":[294.0,297.0,275.0,278.0,299.0,291.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"harina_gf","nombre":"Harina gluten free","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":10.48,"proyeccion":10.57,"stock_actual":1.7,"necesidad_neta":8.87,"formatos_necesarios":9,"formatos_pedidos":9,"alerta":"OK","diff_formatos":0,"historico":[10.0,11.0,11.0,9.9,10.0,11.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"semola","nombre":"Semola","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 10 kg","formato_size":10.0,"perecedero":"No","consumo_promedio":19.33,"proyeccion":19.73,"stock_actual":3.1,"necesidad_neta":16.63,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[19.0,19.0,20.0,19.0,19.0,20.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"levadura","nombre":"Levadura","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Caja 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":7.7,"proyeccion":7.64,"stock_actual":1.2,"necesidad_neta":6.44,"formatos_necesarios":7,"formatos_pedidos":7,"alerta":"OK","diff_formatos":0,"historico":[7.7,7.4,8.0,8.1,7.5,7.5]},{"sucursal":"Brisas del Golf","ingrediente_id":"oregano","nombre":"Oregano seco","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":2.6,"proyeccion":2.58,"stock_actual":0.4,"necesidad_neta":2.18,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[2.7,2.5,2.5,2.7,2.7,2.5]},{"sucursal":"Brisas del Golf","ingrediente_id":"mozzarella","nombre":"Mozzarella","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 10 kg","formato_size":10.0,"perecedero":"Si","consumo_promedio":199.5,"proyeccion":202.2,"stock_actual":22.0,"necesidad_neta":180.2,"formatos_necesarios":19,"formatos_pedidos":0,"alerta":"FALTANTE","diff_formatos":-19,"historico":[196.0,200.0,198.0,203.0,199.0,201.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"burrata","nombre":"Burrata","proveedor":"Distrib. Bella Italia","unidad":"und","formato_compra":"Caja x 12 und","formato_size":12.0,"perecedero":"Si","consumo_promedio":26.17,"proyeccion":26.27,"stock_actual":4.2,"necesidad_neta":22.07,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[26.0,27.0,26.0,25.0,26.0,27.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"salsa_pelatti","nombre":"Salsa pelatti","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Lata 2.55 kg","formato_size":2.55,"perecedero":"No","consumo_promedio":77.83,"proyeccion":79.53,"stock_actual":12.0,"necesidad_neta":67.53,"formatos_necesarios":27,"formatos_pedidos":26,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[74.0,79.0,82.0,76.0,75.0,81.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"pepperoni","nombre":"Pepperoni","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":38.33,"proyeccion":38.33,"stock_actual":6.0,"necesidad_neta":32.33,"formatos_necesarios":7,"formatos_pedidos":7,"alerta":"OK","diff_formatos":0,"historico":[38.0,37.0,40.0,40.0,37.0,38.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"jamon","nombre":"Jamon","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":26.0,"proyeccion":25.4,"stock_actual":3.8,"necesidad_neta":21.6,"formatos_necesarios":6,"formatos_pedidos":6,"alerta":"OK","diff_formatos":0,"historico":[27.0,25.0,26.0,27.0,26.0,25.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"parmesano","nombre":"Parmesano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":15.67,"proyeccion":15.27,"stock_actual":2.4,"necesidad_neta":12.87,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[16.0,16.0,15.0,16.0,16.0,15.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"queso_vegano","nombre":"Queso vegano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":7.88,"proyeccion":7.91,"stock_actual":1.2,"necesidad_neta":6.71,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[7.9,8.2,7.6,7.5,8.0,8.1]},{"sucursal":"Brisas del Golf","ingrediente_id":"aceite_oliva","nombre":"Aceite de oliva","proveedor":"Importadora Istmo","unidad":"L","formato_compra":"Lata 5 L","formato_size":5.0,"perecedero":"No","consumo_promedio":32.67,"proyeccion":33.27,"stock_actual":5.3,"necesidad_neta":27.97,"formatos_necesarios":6,"formatos_pedidos":6,"alerta":"OK","diff_formatos":0,"historico":[31.0,34.0,34.0,31.0,32.0,34.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"aceitunas","nombre":"Aceitunas","proveedor":"Importadora Istmo","unidad":"kg","formato_compra":"Balde 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":12.83,"proyeccion":12.93,"stock_actual":2.0,"necesidad_neta":10.93,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[12.0,13.0,14.0,13.0,12.0,13.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"albahaca","nombre":"Albahaca fresca","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":3.23,"proyeccion":3.17,"stock_actual":0.5,"necesidad_neta":2.67,"formatos_necesarios":11,"formatos_pedidos":11,"alerta":"OK","diff_formatos":0,"historico":[3.3,3.1,3.3,3.4,3.2,3.1]},{"sucursal":"Brisas del Golf","ingrediente_id":"arugula","nombre":"Arugula","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":3.92,"proyeccion":3.89,"stock_actual":0.6,"necesidad_neta":3.29,"formatos_necesarios":14,"formatos_pedidos":14,"alerta":"OK","diff_formatos":0,"historico":[4.1,3.8,3.7,4.0,4.1,3.8]},{"sucursal":"Brisas del Golf","ingrediente_id":"hongos","nombre":"Hongos","proveedor":"Hongos del Valle","unidad":"kg","formato_compra":"Kilo","formato_size":1.0,"perecedero":"Si","consumo_promedio":23.67,"proyeccion":23.67,"stock_actual":3.7,"necesidad_neta":19.97,"formatos_necesarios":20,"formatos_pedidos":20,"alerta":"OK","diff_formatos":0,"historico":[24.0,24.0,23.0,23.0,24.0,24.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"cebolla","nombre":"Cebolla blanca","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Saco 20 kg","formato_size":20.0,"perecedero":"No","consumo_promedio":40.83,"proyeccion":41.33,"stock_actual":12.0,"necesidad_neta":29.33,"formatos_necesarios":2,"formatos_pedidos":5,"alerta":"EXCESO","diff_formatos":3,"historico":[40.0,42.0,39.0,41.0,43.0,40.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"pimenton","nombre":"Pimenton","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":12.83,"proyeccion":12.93,"stock_actual":2.0,"necesidad_neta":10.93,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[12.0,13.0,14.0,13.0,12.0,13.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"pina","nombre":"Pina","proveedor":"Verduras La Huerta","unidad":"und","formato_compra":"Unidad","formato_size":1.0,"perecedero":"Si","consumo_promedio":38.83,"proyeccion":38.73,"stock_actual":6.0,"necesidad_neta":32.73,"formatos_necesarios":33,"formatos_pedidos":33,"alerta":"OK","diff_formatos":0,"historico":[39.0,37.0,40.0,41.0,38.0,38.0]},{"sucursal":"Brisas del Golf","ingrediente_id":"prosciutto","nombre":"Prosciutto","proveedor":"Deli Gourmet","unidad":"kg","formato_compra":"Pieza 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":10.48,"proyeccion":10.33,"stock_actual":1.5,"necesidad_neta":8.83,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[11.0,10.0,10.0,11.0,11.0,9.9]},{"sucursal":"Brisas del Golf","ingrediente_id":"cajas_pizza","nombre":"Cajas de pizza","proveedor":"EmpaqueTodo","unidad":"und","formato_compra":"Paquete 50 und","formato_size":50.0,"perecedero":"No","consumo_promedio":1968.17,"proyeccion":1951.67,"stock_actual":308.0,"necesidad_neta":1643.67,"formatos_necesarios":33,"formatos_pedidos":34,"alerta":"OK","diff_formatos":1,"historico":[2026.0,2001.0,1861.0,1921.0,2046.0,1954.0]},{"sucursal":"Costa del Este","ingrediente_id":"harina","nombre":"Harina 00","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 25 kg","formato_size":25.0,"perecedero":"No","consumo_promedio":277.17,"proyeccion":330.27,"stock_actual":30.0,"necesidad_neta":300.27,"formatos_necesarios":13,"formatos_pedidos":6,"alerta":"QUIEBRE","diff_formatos":-7,"historico":[240.0,255.0,268.0,284.0,300.0,316.0]},{"sucursal":"Costa del Este","ingrediente_id":"harina_gf","nombre":"Harina gluten free","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":8.4,"proyeccion":8.88,"stock_actual":1.4,"necesidad_neta":7.48,"formatos_necesarios":8,"formatos_pedidos":7,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[8.1,8.5,8.1,8.0,8.8,8.9]},{"sucursal":"Costa del Este","ingrediente_id":"semola","nombre":"Semola","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 10 kg","formato_size":10.0,"perecedero":"No","consumo_promedio":15.67,"proyeccion":17.07,"stock_actual":2.6,"necesidad_neta":14.47,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[14.0,16.0,16.0,15.0,16.0,17.0]},{"sucursal":"Costa del Este","ingrediente_id":"levadura","nombre":"Levadura","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Caja 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":6.2,"proyeccion":6.6,"stock_actual":1.0,"necesidad_neta":5.6,"formatos_necesarios":6,"formatos_pedidos":6,"alerta":"OK","diff_formatos":0,"historico":[5.8,5.9,6.5,6.4,6.1,6.5]},{"sucursal":"Costa del Este","ingrediente_id":"oregano","nombre":"Oregano seco","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":2.07,"proyeccion":2.19,"stock_actual":0.3,"necesidad_neta":1.89,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[2.0,1.9,2.1,2.2,2.1,2.1]},{"sucursal":"Costa del Este","ingrediente_id":"mozzarella","nombre":"Mozzarella","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 10 kg","formato_size":10.0,"perecedero":"Si","consumo_promedio":156.17,"proyeccion":161.87,"stock_actual":24.0,"necesidad_neta":137.87,"formatos_necesarios":14,"formatos_pedidos":14,"alerta":"OK","diff_formatos":0,"historico":[157.0,150.0,147.0,161.0,166.0,156.0]},{"sucursal":"Costa del Este","ingrediente_id":"burrata","nombre":"Burrata","proveedor":"Distrib. Bella Italia","unidad":"und","formato_compra":"Caja x 12 und","formato_size":12.0,"perecedero":"Si","consumo_promedio":20.83,"proyeccion":22.13,"stock_actual":3.4,"necesidad_neta":18.73,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[20.0,21.0,20.0,20.0,22.0,22.0]},{"sucursal":"Costa del Este","ingrediente_id":"salsa_pelatti","nombre":"Salsa pelatti","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Lata 2.55 kg","formato_size":2.55,"perecedero":"No","consumo_promedio":62.67,"proyeccion":67.07,"stock_actual":11.0,"necesidad_neta":56.07,"formatos_necesarios":22,"formatos_pedidos":21,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[58.0,64.0,63.0,60.0,63.0,68.0]},{"sucursal":"Costa del Este","ingrediente_id":"pepperoni","nombre":"Pepperoni","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":30.83,"proyeccion":32.73,"stock_actual":5.2,"necesidad_neta":27.53,"formatos_necesarios":6,"formatos_pedidos":6,"alerta":"OK","diff_formatos":0,"historico":[29.0,30.0,32.0,31.0,30.0,33.0]},{"sucursal":"Costa del Este","ingrediente_id":"jamon","nombre":"Jamon","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":20.67,"proyeccion":21.87,"stock_actual":3.2,"necesidad_neta":18.67,"formatos_necesarios":5,"formatos_pedidos":5,"alerta":"OK","diff_formatos":0,"historico":[20.0,19.0,21.0,22.0,21.0,21.0]},{"sucursal":"Costa del Este","ingrediente_id":"parmesano","nombre":"Parmesano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":12.5,"proyeccion":12.4,"stock_actual":1.9,"necesidad_neta":10.5,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[13.0,12.0,12.0,13.0,13.0,12.0]},{"sucursal":"Costa del Este","ingrediente_id":"queso_vegano","nombre":"Queso vegano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":6.3,"proyeccion":6.6,"stock_actual":1.0,"necesidad_neta":5.6,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[6.2,6.3,5.9,6.2,6.7,6.5]},{"sucursal":"Costa del Este","ingrediente_id":"aceite_oliva","nombre":"Aceite de oliva","proveedor":"Importadora Istmo","unidad":"L","formato_compra":"Lata 5 L","formato_size":5.0,"perecedero":"No","consumo_promedio":26.33,"proyeccion":27.73,"stock_actual":4.4,"necesidad_neta":23.33,"formatos_necesarios":5,"formatos_pedidos":5,"alerta":"OK","diff_formatos":0,"historico":[25.0,27.0,26.0,25.0,27.0,28.0]},{"sucursal":"Costa del Este","ingrediente_id":"aceitunas","nombre":"Aceitunas","proveedor":"Importadora Istmo","unidad":"kg","formato_compra":"Balde 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":10.25,"proyeccion":10.9,"stock_actual":1.7,"necesidad_neta":9.2,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[9.5,10.0,11.0,10.0,10.0,11.0]},{"sucursal":"Costa del Este","ingrediente_id":"albahaca","nombre":"Albahaca fresca","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":2.55,"proyeccion":2.68,"stock_actual":0.4,"necesidad_neta":2.28,"formatos_necesarios":10,"formatos_pedidos":9,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[2.4,2.4,2.7,2.7,2.5,2.6]},{"sucursal":"Costa del Este","ingrediente_id":"arugula","nombre":"Arugula","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":3.1,"proyeccion":3.22,"stock_actual":0.5,"necesidad_neta":2.72,"formatos_necesarios":11,"formatos_pedidos":11,"alerta":"OK","diff_formatos":0,"historico":[3.1,2.9,3.0,3.3,3.2,3.1]},{"sucursal":"Costa del Este","ingrediente_id":"hongos","nombre":"Hongos","proveedor":"Hongos del Valle","unidad":"kg","formato_compra":"Kilo","formato_size":1.0,"perecedero":"Si","consumo_promedio":18.83,"proyeccion":19.53,"stock_actual":3.0,"necesidad_neta":16.53,"formatos_necesarios":17,"formatos_pedidos":16,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[19.0,18.0,18.0,19.0,20.0,19.0]},{"sucursal":"Costa del Este","ingrediente_id":"cebolla","nombre":"Cebolla blanca","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Saco 20 kg","formato_size":20.0,"perecedero":"No","consumo_promedio":33.5,"proyeccion":35.8,"stock_actual":5.5,"necesidad_neta":30.3,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[32.0,34.0,32.0,32.0,35.0,36.0]},{"sucursal":"Costa del Este","ingrediente_id":"pimenton","nombre":"Pimenton","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":10.27,"proyeccion":10.87,"stock_actual":1.7,"necesidad_neta":9.17,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[9.6,10.0,11.0,10.0,10.0,11.0]},{"sucursal":"Costa del Este","ingrediente_id":"pina","nombre":"Pina","proveedor":"Verduras La Huerta","unidad":"und","formato_compra":"Unidad","formato_size":1.0,"perecedero":"Si","consumo_promedio":30.83,"proyeccion":32.33,"stock_actual":5.0,"necesidad_neta":27.33,"formatos_necesarios":28,"formatos_pedidos":26,"alerta":"QUIEBRE","diff_formatos":-2,"historico":[29.0,30.0,32.0,32.0,30.0,32.0]},{"sucursal":"Costa del Este","ingrediente_id":"prosciutto","nombre":"Prosciutto","proveedor":"Deli Gourmet","unidad":"kg","formato_compra":"Pieza 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":8.23,"proyeccion":8.55,"stock_actual":1.3,"necesidad_neta":7.25,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[8.1,7.7,8.2,8.8,8.4,8.2]},{"sucursal":"Costa del Este","ingrediente_id":"cajas_pizza","nombre":"Cajas de pizza","proveedor":"EmpaqueTodo","unidad":"und","formato_compra":"Paquete 50 und","formato_size":50.0,"perecedero":"No","consumo_promedio":1563.5,"proyeccion":1616.0,"stock_actual":245.0,"necesidad_neta":1371.0,"formatos_necesarios":28,"formatos_pedidos":27,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[1575.0,1509.0,1472.0,1602.0,1659.0,1564.0]},{"sucursal":"Marbella","ingrediente_id":"harina","nombre":"Harina 00","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 25 kg","formato_size":25.0,"perecedero":"No","consumo_promedio":198.0,"proyeccion":193.8,"stock_actual":29.0,"necesidad_neta":164.8,"formatos_necesarios":7,"formatos_pedidos":7,"alerta":"OK","diff_formatos":0,"historico":[207.0,192.0,191.0,206.0,203.0,189.0]},{"sucursal":"Marbella","ingrediente_id":"harina_gf","nombre":"Harina gluten free","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":7.28,"proyeccion":7.21,"stock_actual":1.1,"necesidad_neta":6.11,"formatos_necesarios":7,"formatos_pedidos":7,"alerta":"OK","diff_formatos":0,"historico":[7.5,7.4,6.9,7.1,7.6,7.2]},{"sucursal":"Marbella","ingrediente_id":"semola","nombre":"Semola","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 10 kg","formato_size":10.0,"perecedero":"No","consumo_promedio":13.67,"proyeccion":14.07,"stock_actual":2.1,"necesidad_neta":11.97,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[13.0,14.0,14.0,13.0,14.0,14.0]},{"sucursal":"Marbella","ingrediente_id":"levadura","nombre":"Levadura","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Caja 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":5.4,"proyeccion":5.52,"stock_actual":0.9,"necesidad_neta":4.62,"formatos_necesarios":5,"formatos_pedidos":5,"alerta":"OK","diff_formatos":0,"historico":[5.1,5.5,5.7,5.3,5.2,5.6]},{"sucursal":"Marbella","ingrediente_id":"oregano","nombre":"Oregano seco","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":1.8,"proyeccion":1.8,"stock_actual":0.3,"necesidad_neta":1.5,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[1.8,1.7,1.9,1.9,1.7,1.8]},{"sucursal":"Marbella","ingrediente_id":"mozzarella","nombre":"Mozzarella","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 10 kg","formato_size":10.0,"perecedero":"Si","consumo_promedio":134.17,"proyeccion":131.67,"stock_actual":20.0,"necesidad_neta":111.67,"formatos_necesarios":12,"formatos_pedidos":12,"alerta":"OK","diff_formatos":0,"historico":[139.0,129.0,132.0,141.0,136.0,128.0]},{"sucursal":"Marbella","ingrediente_id":"burrata","nombre":"Burrata","proveedor":"Distrib. Bella Italia","unidad":"und","formato_compra":"Caja x 12 und","formato_size":12.0,"perecedero":"Si","consumo_promedio":18.17,"proyeccion":18.07,"stock_actual":2.7,"necesidad_neta":15.37,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[19.0,18.0,17.0,18.0,19.0,18.0]},{"sucursal":"Marbella","ingrediente_id":"salsa_pelatti","nombre":"Salsa pelatti","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Lata 2.55 kg","formato_size":2.55,"perecedero":"No","consumo_promedio":54.5,"proyeccion":54.8,"stock_actual":8.8,"necesidad_neta":46.0,"formatos_necesarios":19,"formatos_pedidos":18,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[54.0,57.0,53.0,52.0,55.0,56.0]},{"sucursal":"Marbella","ingrediente_id":"pepperoni","nombre":"Pepperoni","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":49.17,"proyeccion":29.99,"stock_actual":4.7,"necesidad_neta":25.29,"formatos_necesarios":6,"formatos_pedidos":5,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[28.0,30.0,150.0,27.0,29.0,31.0]},{"sucursal":"Marbella","ingrediente_id":"jamon","nombre":"Jamon","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":17.67,"proyeccion":18.07,"stock_actual":2.8,"necesidad_neta":15.27,"formatos_necesarios":4,"formatos_pedidos":4,"alerta":"OK","diff_formatos":0,"historico":[17.0,17.0,19.0,18.0,17.0,18.0]},{"sucursal":"Marbella","ingrediente_id":"parmesano","nombre":"Parmesano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":10.67,"proyeccion":10.47,"stock_actual":1.5,"necesidad_neta":8.97,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[11.0,10.0,11.0,11.0,11.0,10.0]},{"sucursal":"Marbella","ingrediente_id":"queso_vegano","nombre":"Queso vegano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":5.42,"proyeccion":5.27,"stock_actual":0.8,"necesidad_neta":4.47,"formatos_necesarios":1,"formatos_pedidos":1,"alerta":"OK","diff_formatos":0,"historico":[5.7,5.4,5.1,5.5,5.6,5.2]},{"sucursal":"Marbella","ingrediente_id":"aceite_oliva","nombre":"Aceite de oliva","proveedor":"Importadora Istmo","unidad":"L","formato_compra":"Lata 5 L","formato_size":5.0,"perecedero":"No","consumo_promedio":22.67,"proyeccion":22.67,"stock_actual":3.6,"necesidad_neta":19.07,"formatos_necesarios":4,"formatos_pedidos":4,"alerta":"OK","diff_formatos":0,"historico":[23.0,23.0,22.0,22.0,23.0,23.0]},{"sucursal":"Marbella","ingrediente_id":"aceitunas","nombre":"Aceitunas","proveedor":"Importadora Istmo","unidad":"kg","formato_compra":"Balde 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":9.03,"proyeccion":9.17,"stock_actual":1.5,"necesidad_neta":7.67,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[8.7,9.4,9.2,8.6,8.9,9.4]},{"sucursal":"Marbella","ingrediente_id":"albahaca","nombre":"Albahaca fresca","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":2.22,"proyeccion":2.27,"stock_actual":0.4,"necesidad_neta":1.87,"formatos_necesarios":8,"formatos_pedidos":8,"alerta":"OK","diff_formatos":0,"historico":[2.1,2.2,2.4,2.2,2.1,2.3]},{"sucursal":"Marbella","ingrediente_id":"arugula","nombre":"Arugula","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":2.67,"proyeccion":2.63,"stock_actual":0.4,"necesidad_neta":2.23,"formatos_necesarios":9,"formatos_pedidos":10,"alerta":"OK","diff_formatos":1,"historico":[2.7,2.6,2.7,2.8,2.6,2.6]},{"sucursal":"Marbella","ingrediente_id":"hongos","nombre":"Hongos","proveedor":"Hongos del Valle","unidad":"kg","formato_compra":"Kilo","formato_size":1.0,"perecedero":"Si","consumo_promedio":16.33,"proyeccion":15.73,"stock_actual":2.4,"necesidad_neta":13.33,"formatos_necesarios":14,"formatos_pedidos":14,"alerta":"OK","diff_formatos":0,"historico":[17.0,16.0,16.0,17.0,17.0,15.0]},{"sucursal":"Marbella","ingrediente_id":"cebolla","nombre":"Cebolla blanca","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Saco 20 kg","formato_size":20.0,"perecedero":"No","consumo_promedio":29.17,"proyeccion":28.67,"stock_actual":4.4,"necesidad_neta":24.27,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[30.0,30.0,28.0,28.0,30.0,29.0]},{"sucursal":"Marbella","ingrediente_id":"pimenton","nombre":"Pimenton","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":9.07,"proyeccion":9.23,"stock_actual":1.5,"necesidad_neta":7.73,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[8.8,9.4,9.1,8.6,9.1,9.4]},{"sucursal":"Marbella","ingrediente_id":"pina","nombre":"Pina","proveedor":"Verduras La Huerta","unidad":"und","formato_compra":"Unidad","formato_size":1.0,"perecedero":"Si","consumo_promedio":26.83,"proyeccion":27.33,"stock_actual":4.2,"necesidad_neta":23.13,"formatos_necesarios":24,"formatos_pedidos":23,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[26.0,27.0,28.0,26.0,26.0,28.0]},{"sucursal":"Marbella","ingrediente_id":"prosciutto","nombre":"Prosciutto","proveedor":"Deli Gourmet","unidad":"kg","formato_compra":"Pieza 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":7.13,"proyeccion":7.09,"stock_actual":1.1,"necesidad_neta":5.99,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[7.1,6.9,7.4,7.5,6.9,7.0]},{"sucursal":"Marbella","ingrediente_id":"cajas_pizza","nombre":"Cajas de pizza","proveedor":"EmpaqueTodo","unidad":"und","formato_compra":"Paquete 50 und","formato_size":50.0,"perecedero":"No","consumo_promedio":1345.67,"proyeccion":1319.07,"stock_actual":196.0,"necesidad_neta":1123.07,"formatos_necesarios":23,"formatos_pedidos":23,"alerta":"OK","diff_formatos":0,"historico":[1398.0,1297.0,1316.0,1412.0,1368.0,1283.0]},{"sucursal":"Via Argentina","ingrediente_id":"harina","nombre":"Harina 00","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 25 kg","formato_size":25.0,"perecedero":"No","consumo_promedio":131.17,"proyeccion":129.47,"stock_actual":20.0,"necesidad_neta":109.47,"formatos_necesarios":5,"formatos_pedidos":5,"alerta":"OK","diff_formatos":0,"historico":[134.0,126.0,131.0,139.0,131.0,126.0]},{"sucursal":"Via Argentina","ingrediente_id":"harina_gf","nombre":"Harina gluten free","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":4.82,"proyeccion":4.71,"stock_actual":0.7,"necesidad_neta":4.01,"formatos_necesarios":5,"formatos_pedidos":5,"alerta":"OK","diff_formatos":0,"historico":[5.0,4.8,4.6,4.9,5.0,4.6]},{"sucursal":"Via Argentina","ingrediente_id":"semola","nombre":"Semola","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Saco 10 kg","formato_size":10.0,"perecedero":"No","consumo_promedio":9.1,"proyeccion":9.1,"stock_actual":1.4,"necesidad_neta":7.7,"formatos_necesarios":1,"formatos_pedidos":1,"alerta":"OK","diff_formatos":0,"historico":[9.2,9.4,8.7,8.7,9.4,9.2]},{"sucursal":"Via Argentina","ingrediente_id":"levadura","nombre":"Levadura","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Caja 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":3.62,"proyeccion":3.71,"stock_actual":0.6,"necesidad_neta":3.11,"formatos_necesarios":4,"formatos_pedidos":4,"alerta":"OK","diff_formatos":0,"historico":[3.5,3.7,3.7,3.4,3.6,3.8]},{"sucursal":"Via Argentina","ingrediente_id":"oregano","nombre":"Oregano seco","proveedor":"Molinos Central","unidad":"kg","formato_compra":"Bolsa 1 kg","formato_size":1.0,"perecedero":"No","consumo_promedio":1.18,"proyeccion":1.19,"stock_actual":0.2,"necesidad_neta":0.99,"formatos_necesarios":1,"formatos_pedidos":1,"alerta":"OK","diff_formatos":0,"historico":[1.1,1.2,1.3,1.2,1.1,1.2]},{"sucursal":"Via Argentina","ingrediente_id":"mozzarella","nombre":"Mozzarella","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 10 kg","formato_size":10.0,"perecedero":"Si","consumo_promedio":89.17,"proyeccion":88.07,"stock_actual":13.0,"necesidad_neta":75.07,"formatos_necesarios":8,"formatos_pedidos":8,"alerta":"OK","diff_formatos":0,"historico":[90.0,86.0,91.0,94.0,88.0,86.0]},{"sucursal":"Via Argentina","ingrediente_id":"burrata","nombre":"Burrata","proveedor":"Distrib. Bella Italia","unidad":"und","formato_compra":"Caja x 12 und","formato_size":12.0,"perecedero":"Si","consumo_promedio":12.0,"proyeccion":11.0,"stock_actual":1.7,"necesidad_neta":9.3,"formatos_necesarios":1,"formatos_pedidos":1,"alerta":"OK","diff_formatos":0,"historico":[13.0,12.0,12.0,12.0,12.0,11.0]},{"sucursal":"Via Argentina","ingrediente_id":"salsa_pelatti","nombre":"Salsa pelatti","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Lata 2.55 kg","formato_size":2.55,"perecedero":"No","consumo_promedio":36.17,"proyeccion":36.07,"stock_actual":5.6,"necesidad_neta":30.47,"formatos_necesarios":12,"formatos_pedidos":12,"alerta":"OK","diff_formatos":0,"historico":[37.0,37.0,34.0,35.0,38.0,36.0]},{"sucursal":"Via Argentina","ingrediente_id":"pepperoni","nombre":"Pepperoni","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":18.17,"proyeccion":18.27,"stock_actual":2.9,"necesidad_neta":15.37,"formatos_necesarios":4,"formatos_pedidos":4,"alerta":"OK","diff_formatos":0,"historico":[18.0,19.0,18.0,17.0,18.0,19.0]},{"sucursal":"Via Argentina","ingrediente_id":"jamon","nombre":"Jamon","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":11.83,"proyeccion":11.93,"stock_actual":1.9,"necesidad_neta":10.03,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[11.0,12.0,13.0,12.0,11.0,12.0]},{"sucursal":"Via Argentina","ingrediente_id":"parmesano","nombre":"Parmesano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":7.13,"proyeccion":7.09,"stock_actual":1.1,"necesidad_neta":5.99,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[7.1,6.9,7.4,7.5,6.9,7.0]},{"sucursal":"Via Argentina","ingrediente_id":"queso_vegano","nombre":"Queso vegano","proveedor":"Distrib. Bella Italia","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":3.58,"proyeccion":3.49,"stock_actual":0.5,"necesidad_neta":2.99,"formatos_necesarios":1,"formatos_pedidos":1,"alerta":"OK","diff_formatos":0,"historico":[3.7,3.5,3.5,3.8,3.6,3.4]},{"sucursal":"Via Argentina","ingrediente_id":"aceite_oliva","nombre":"Aceite de oliva","proveedor":"Importadora Istmo","unidad":"L","formato_compra":"Lata 5 L","formato_size":5.0,"perecedero":"No","consumo_promedio":15.17,"proyeccion":15.07,"stock_actual":2.3,"necesidad_neta":12.77,"formatos_necesarios":3,"formatos_pedidos":3,"alerta":"OK","diff_formatos":0,"historico":[16.0,15.0,14.0,15.0,16.0,15.0]},{"sucursal":"Via Argentina","ingrediente_id":"aceitunas","nombre":"Aceitunas","proveedor":"Importadora Istmo","unidad":"kg","formato_compra":"Balde 5 kg","formato_size":5.0,"perecedero":"No","consumo_promedio":6.03,"proyeccion":6.05,"stock_actual":1.0,"necesidad_neta":5.05,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[6.0,6.3,5.9,5.7,6.1,6.2]},{"sucursal":"Via Argentina","ingrediente_id":"albahaca","nombre":"Albahaca fresca","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":1.42,"proyeccion":1.5,"stock_actual":1.0,"necesidad_neta":0.5,"formatos_necesarios":2,"formatos_pedidos":20,"alerta":"EXCESO","diff_formatos":18,"historico":[1.5,1.5,1.0,1.5,1.5,1.5]},{"sucursal":"Via Argentina","ingrediente_id":"arugula","nombre":"Arugula","proveedor":"AgroFresco","unidad":"kg","formato_compra":"Paquete 250 gr","formato_size":0.25,"perecedero":"Si","consumo_promedio":1.77,"proyeccion":1.81,"stock_actual":0.3,"necesidad_neta":1.51,"formatos_necesarios":7,"formatos_pedidos":6,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[1.7,1.7,1.9,1.8,1.7,1.8]},{"sucursal":"Via Argentina","ingrediente_id":"hongos","nombre":"Hongos","proveedor":"Hongos del Valle","unidad":"kg","formato_compra":"Kilo","formato_size":1.0,"perecedero":"Si","consumo_promedio":10.67,"proyeccion":10.47,"stock_actual":1.5,"necesidad_neta":8.97,"formatos_necesarios":9,"formatos_pedidos":10,"alerta":"OK","diff_formatos":1,"historico":[11.0,10.0,11.0,11.0,11.0,10.0]},{"sucursal":"Via Argentina","ingrediente_id":"cebolla","nombre":"Cebolla blanca","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Saco 20 kg","formato_size":20.0,"perecedero":"No","consumo_promedio":19.33,"proyeccion":19.33,"stock_actual":2.9,"necesidad_neta":16.43,"formatos_necesarios":1,"formatos_pedidos":1,"alerta":"OK","diff_formatos":0,"historico":[20.0,19.0,18.0,20.0,20.0,19.0]},{"sucursal":"Via Argentina","ingrediente_id":"pimenton","nombre":"Pimenton","proveedor":"Verduras La Huerta","unidad":"kg","formato_compra":"Caja 5 kg","formato_size":5.0,"perecedero":"Si","consumo_promedio":6.07,"proyeccion":6.09,"stock_actual":1.0,"necesidad_neta":5.09,"formatos_necesarios":2,"formatos_pedidos":2,"alerta":"OK","diff_formatos":0,"historico":[6.1,6.3,5.8,5.8,6.2,6.2]},{"sucursal":"Via Argentina","ingrediente_id":"pina","nombre":"Pina","proveedor":"Verduras La Huerta","unidad":"und","formato_compra":"Unidad","formato_size":1.0,"perecedero":"Si","consumo_promedio":18.0,"proyeccion":18.6,"stock_actual":2.9,"necesidad_neta":15.7,"formatos_necesarios":16,"formatos_pedidos":16,"alerta":"OK","diff_formatos":0,"historico":[17.0,19.0,18.0,17.0,18.0,19.0]},{"sucursal":"Via Argentina","ingrediente_id":"prosciutto","nombre":"Prosciutto","proveedor":"Deli Gourmet","unidad":"kg","formato_compra":"Pieza 4 kg","formato_size":4.0,"perecedero":"Si","consumo_promedio":4.75,"proyeccion":4.8,"stock_actual":0.8,"necesidad_neta":4.0,"formatos_necesarios":2,"formatos_pedidos":1,"alerta":"AJUSTADO","diff_formatos":-1,"historico":[4.6,4.7,5.0,4.8,4.6,4.8]},{"sucursal":"Via Argentina","ingrediente_id":"cajas_pizza","nombre":"Cajas de pizza","proveedor":"EmpaqueTodo","unidad":"und","formato_compra":"Paquete 50 und","formato_size":50.0,"perecedero":"No","consumo_promedio":891.83,"proyeccion":883.13,"stock_actual":131.0,"necesidad_neta":752.13,"formatos_necesarios":16,"formatos_pedidos":16,"alerta":"OK","diff_formatos":0,"historico":[902.0,855.0,909.0,942.0,880.0,863.0]},{"sucursal":"Costa del Este","ingrediente_id":"aji_chombo","nombre":"aji_chombo","proveedor":"DESCONOCIDO","unidad":"?","formato_compra":"?","formato_size":1,"perecedero":"?","consumo_promedio":0,"proyeccion":0,"stock_actual":0,"necesidad_neta":0,"formatos_necesarios":0,"formatos_pedidos":3,"alerta":"INGREDIENTE_DESCONOCIDO","diff_formatos":3,"historico":[]}]};

// ═══════════════════════════════════
// STATE
// ═══════════════════════════════════
let currentSuc = '__TODAS__';
let currentFilter = 'TODOS';
let currentTab = 'alertas';
let openCards = new Set();

// ═══════════════════════════════════
// INIT
// ═══════════════════════════════════
function init() {
  updateCounts();
  updateSidebarBadges();
  renderAlerts();
  renderProveedores();
  renderAnomalias();
}

function updateCounts() {
  const items = DATA.resultados;
  document.getElementById('cntQ').textContent = items.filter(r => r.alerta==='QUIEBRE'||r.alerta==='FALTANTE').length;
  document.getElementById('cntE').textContent = items.filter(r => r.alerta==='EXCESO').length;
  document.getElementById('cntA').textContent = items.filter(r => r.alerta==='AJUSTADO').length;
  document.getElementById('cntOK').textContent = items.filter(r => r.alerta==='OK').length;
  document.getElementById('cntU').textContent = items.filter(r => r.alerta==='INGREDIENTE_DESCONOCIDO').length;
}

function updateSidebarBadges() {
  const sucs = ['Brisas del Golf','Costa del Este','Marbella','Via Argentina'];
  sucs.forEach(suc => {
    const items = DATA.resultados.filter(r => r.sucursal===suc);
    const q = items.filter(r => r.alerta==='QUIEBRE'||r.alerta==='FALTANTE').length;
    const e = items.filter(r => r.alerta==='EXCESO').length;
    const a = items.filter(r => r.alerta==='AJUSTADO').length;
    const u = items.filter(r => r.alerta==='INGREDIENTE_DESCONOCIDO').length;
    let html = '';
    if(q) html += `<span class="badge Q">${q}Q</span>`;
    if(e) html += `<span class="badge E">${e}E</span>`;
    if(a) html += `<span class="badge A">${a}A</span>`;
    if(u) html += `<span class="badge U">${u}?</span>`;
    document.getElementById('badges-'+suc).innerHTML = html;
  });
}

function setSucursal(suc) {
  currentSuc = suc;
  document.querySelectorAll('.suc-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('btn-'+suc).classList.add('active');
  openCards.clear();
  renderAlerts();
  renderProveedores();
}

function setFilter(f) {
  currentFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  openCards.clear();
  renderAlerts();
}

function filterGlobal(f) {
  currentSuc = '__TODAS__';
  currentFilter = f;
  document.querySelectorAll('.suc-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('btn-__TODAS__').classList.add('active');
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.filter-btn[onclick="setFilter('${f}')"]`).classList.add('active');
  showTab('alertas');
  renderAlerts();
}

function showTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.querySelector(`.tab-btn[onclick="showTab('${tab}')"]`).classList.add('active');
  document.getElementById('tab-'+tab).classList.add('active');
}

// ═══════════════════════════════════
// ALERTS RENDER
// ═══════════════════════════════════
function getAlertMsg(r) {
  const suc = r.sucursal;
  const nom = r.nombre;
  const und = r.unidad;
  const fmt = r.formato_compra;
  if(r.alerta==='FALTANTE') return `🚨 FALTANTE: ${suc} NO incluyó ${nom} en su orden. Necesita ${r.formatos_necesarios} ${fmt} (proyección: ${r.proyeccion.toFixed(1)} ${und}, stock: ${r.stock_actual} ${und}). Riesgo crítico de quiebre durante el servicio.`;
  if(r.alerta==='QUIEBRE') return `🚨 QUIEBRE: ${suc} pide ${r.formatos_pedidos} ${fmt} de ${nom} pero necesita ${r.formatos_necesarios}. Déficit de ${Math.abs(r.diff_formatos)} formato(s) = ${(Math.abs(r.diff_formatos)*r.formato_size).toFixed(1)} ${und} que faltarán. Riesgo de quedarse sin producto en pleno servicio.`;
  if(r.alerta==='EXCESO') return `⚠️ EXCESO: ${suc} pide ${r.formatos_pedidos} ${fmt} de ${nom} pero solo necesita ${r.formatos_necesarios}. Sobran ${r.diff_formatos} formato(s) = ${(r.diff_formatos*r.formato_size).toFixed(1)} ${und} innecesarios.${r.perecedero==='Si' ? ' ⚠️ Es perecedero — riesgo de vencimiento.' : ''}`;
  if(r.alerta==='AJUSTADO') return `⚡ ZONA DE RIESGO: ${suc} pide 1 formato menos que lo proyectado para ${nom}. Con alta demanda o variación, podría quedarse corto. Considerar subir a ${r.formatos_pedidos+1} ${fmt}.`;
  if(r.alerta==='INGREDIENTE_DESCONOCIDO') return `❓ DESCONOCIDO: ${suc} pide ${r.formatos_pedidos} unidad(es) de "${nom}" que no existe en el catálogo de ingredientes. Verificar si es un error de nombre o un ingrediente nuevo que debe ser registrado.`;
  return `✅ OK: La orden de ${nom} para ${suc} es correcta. Pide ${r.formatos_pedidos} ${fmt} y necesita ${r.formatos_necesarios}.`;
}

function getNumClass(r) {
  if(r.alerta==='QUIEBRE'||r.alerta==='FALTANTE') return 'red';
  if(r.alerta==='EXCESO') return 'orange';
  if(r.alerta==='AJUSTADO') return 'yellow';
  return 'green';
}

function buildSparkline(historico) {
  if(!historico || historico.length===0) return '<div style="color:var(--muted);font-size:11px">Sin datos</div>';
  const max = Math.max(...historico);
  const bars = historico.map((v,i) => {
    const h = Math.max(4, Math.round((v/max)*36));
    return `<div class="sp-bar" style="height:${h}px" title="S${i+1}: ${v}"></div>`;
  }).join('');
  return `<div class="sparkline">${bars}</div><div style="display:flex;justify-content:space-between;margin-top:4px">${historico.map((v,i)=>`<span style="font-size:9px;color:var(--muted);font-family:var(--font-mono)">S${i+1}</span>`).join('')}</div>`;
}

function renderAlerts() {
  const items = DATA.resultados.filter(r => {
    const sucOk = currentSuc==='__TODAS__' || r.sucursal===currentSuc;
    const filterOk = currentFilter==='TODOS' || r.alerta===currentFilter ||
      (currentFilter==='QUIEBRE' && (r.alerta==='QUIEBRE'||r.alerta==='FALTANTE'));
    return sucOk && filterOk;
  });

  // Sort: danger first
  const order = {FALTANTE:0,QUIEBRE:1,EXCESO:2,INGREDIENTE_DESCONOCIDO:3,AJUSTADO:4,OK:5};
  items.sort((a,b) => (order[a.alerta]||5)-(order[b.alerta]||5));

  const container = document.getElementById('alertsList');
  if(items.length===0){
    container.innerHTML = '<div style="text-align:center;padding:60px;color:var(--muted)">No hay alertas que coincidan con el filtro.</div>';
    return;
  }

  container.innerHTML = items.map(r => {
    const key = r.sucursal+'|'+r.ingrediente_id;
    const isOpen = openCards.has(key);
    const numClass = getNumClass(r);
    const alertMsg = getAlertMsg(r);
    return `
    <div class="alert-card ${r.alerta}" id="card-${key.replace(/[^a-z0-9]/gi,'_')}">
      <div class="alert-row" onclick="toggleCard('${key}')">
        <div class="alert-status ${r.alerta}">
          <div class="dot"></div>
          <span class="tag">${r.alerta==='FALTANTE'?'FALTANTE':r.alerta}</span>
        </div>
        <div class="alert-nombre">
          ${r.nombre}
          ${r.perecedero==='Si'?'<span class="perecedero-tag">❄ Perece</span>':'<span class="perecedero-tag no">Estable</span>'}
        </div>
        <div class="alert-proveedor">${r.proveedor}</div>
        ${currentSuc==='__TODAS__'?`<div style="font-size:11px;color:var(--muted);width:120px;font-family:var(--font-mono)">${r.sucursal}</div>`:''}
        <div class="alert-nums">
          <div class="num-group">
            <div class="val">${r.proyeccion.toFixed(1)} <span style="font-size:10px;color:var(--muted)">${r.unidad}</span></div>
            <div class="lbl">Proyección</div>
          </div>
          <div class="num-group">
            <div class="val">${r.stock_actual}</div>
            <div class="lbl">Stock</div>
          </div>
          <div class="num-group">
            <div class="val ${numClass}">${r.formatos_pedidos} / ${r.formatos_necesarios}</div>
            <div class="lbl">Pedido / Necesario</div>
          </div>
          <div style="font-size:18px;color:var(--muted);transition:transform .2s;transform:rotate(${isOpen?'90':'0'}deg)">›</div>
        </div>
      </div>
      <div class="alert-detail ${isOpen?'open':''}">
        <div class="alerta-text">${alertMsg}</div>
        <div class="detail-grid">
          <div class="detail-item">
            <div class="d-label">Formato de compra</div>
            <div class="d-val">${r.formato_compra}</div>
          </div>
          <div class="detail-item">
            <div class="d-label">Necesidad neta</div>
            <div class="d-val">${r.necesidad_neta.toFixed(2)} ${r.unidad}</div>
          </div>
          <div class="detail-item">
            <div class="d-label">Consumo promedio</div>
            <div class="d-val">${r.consumo_promedio.toFixed(2)} ${r.unidad}</div>
          </div>
        </div>
        <div class="sparkline-wrap">
          <div class="sp-label">Consumo histórico S1–S6 + proyección S7</div>
          ${buildSparkline(r.historico)}
          <div style="margin-top:8px;font-size:11px;font-family:var(--font-mono);color:var(--accent)">▶ Proyección S7: ${r.proyeccion.toFixed(1)} ${r.unidad} (regresión lineal, sin outliers)</div>
        </div>
      </div>
    </div>`;
  }).join('');
}

function toggleCard(key) {
  if(openCards.has(key)) openCards.delete(key);
  else openCards.add(key);
  renderAlerts();
}

// ═══════════════════════════════════
// PROVEEDORES
// ═══════════════════════════════════
const PROV_ICONS = {
  'Molinos Central':'🌾','Distrib. Bella Italia':'🧀','Importadora Istmo':'🫒',
  'AgroFresco':'🌿','Hongos del Valle':'🍄','Verduras La Huerta':'🥬',
  'Deli Gourmet':'🥩','EmpaqueTodo':'📦','DESCONOCIDO':'❓'
};

function renderProveedores() {
  const items = DATA.resultados.filter(r =>
    currentSuc==='__TODAS__' || r.sucursal===currentSuc
  );
  const byProv = {};
  items.forEach(r => {
    if(!byProv[r.proveedor]) byProv[r.proveedor]=[];
    byProv[r.proveedor].push(r);
  });

  const container = document.getElementById('proveedoresList');
  container.innerHTML = Object.entries(byProv).map(([prov, rows]) => {
    const total = rows.reduce((s,r)=>s+r.formatos_pedidos,0);
    const itemsHtml = rows.map(r => `
      <div class="prov-item">
        <div class="pi-name">${r.nombre}</div>
        <div class="pi-suc">${r.sucursal}</div>
        <div class="pi-qty">${r.formatos_pedidos}</div>
        <div class="pi-fmt">${r.formato_compra}</div>
        <div class="dot ${r.alerta}" style="margin-left:8px"></div>
      </div>`).join('');
    return `
    <div class="prov-section">
      <div class="prov-header">
        <span class="prov-icon">${PROV_ICONS[prov]||'📦'}</span>
        <span>${prov}</span>
        <span class="prov-total">${rows.length} ítem(s) · ${total} formatos</span>
      </div>
      <div class="prov-items">${itemsHtml}</div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════
// ANOMALIAS CROSS
// ═══════════════════════════════════
function renderAnomalias() {
  const container = document.getElementById('anomaliasList');
  // Computed cross anomalies from the data
  const anomalias = [
    {
      sucursal: 'Marbella', ingrediente: 'Pepperoni',
      tipo: 'dato atípico detectado',
      text: 'En S3, Marbella registró 150 kg de pepperoni — 5× su consumo habitual (~30 kg). La herramienta identificó y excluyó este outlier automáticamente para calcular la proyección correcta (~30 kg). Posible error de carga o evento especial.'
    },
    {
      sucursal: 'Via Argentina', ingrediente: 'Albahaca fresca',
      tipo: 'exceso extremo (18× la necesidad)',
      text: 'Via Argentina pide 20 paquetes de albahaca fresca pero solo necesita 2. La albahaca es perecedera (250 gr por paquete) — está comprando 5 kg cuando necesita apenas 500 gr. Posible error en la orden (puede haber confundido kg con paquetes).'
    },
    {
      sucursal: 'Costa del Este', ingrediente: 'Harina 00',
      tipo: 'tendencia de crecimiento ignorada',
      text: 'Costa del Este muestra crecimiento sostenido en harina: 240→255→268→284→300→316 kg. La regresión proyecta 330 kg para S7. Sin embargo, la sucursal pide solo 6 sacos (150 kg). Con 30 kg de stock, necesitará 300 kg netos = 13 sacos. El déficit es de 7 sacos.'
    },
    {
      sucursal: 'Costa del Este', ingrediente: 'Ají chombo',
      tipo: 'ingrediente no registrado',
      text: '"aji_chombo" no existe en el catálogo de ingredientes. No tiene histórico de consumo, proveedor, ni formato de compra asociado. La sucursal pide 3 unidades sin especificación. Requiere verificación y registro en el sistema.'
    },
    {
      sucursal: 'Brisas del Golf', ingrediente: 'Mozzarella',
      tipo: 'ingrediente completamente omitido',
      text: 'Brisas del Golf NO incluyó mozzarella en su orden. Necesita 19 cajas (190 kg) con apenas 22 kg de stock. Sin reposición, se quedará sin el ingrediente principal a mitad de semana. Alerta crítica.'
    }
  ];

  container.innerHTML = anomalias.map(a => `
    <div class="anomaly-card">
      <div class="an-header">
        <span style="font-size:16px">${a.tipo.includes('exceso')||a.tipo.includes('omitido')||a.tipo.includes('ignorada')?'🚨':a.tipo.includes('no registrado')?'❓':'⚠️'}</span>
        <span class="an-title">${a.sucursal} · ${a.ingrediente}</span>
        <span style="font-size:10px;font-family:var(--font-mono);color:var(--muted);margin-left:auto;text-transform:uppercase">${a.tipo}</span>
      </div>
      <div class="an-text">${a.text}</div>
    </div>
  `).join('');
}

// ═══════════════════════════════════
// CHAT IA
// ═══════════════════════════════════
function buildSystemPrompt() {
  const summary = DATA.resultados.map(r =>
    `${r.sucursal}|${r.nombre}|${r.proveedor}|alerta:${r.alerta}|proyeccion:${r.proyeccion.toFixed(1)}${r.unidad}|stock:${r.stock_actual}|pedido:${r.formatos_pedidos}x${r.formato_compra}|necesario:${r.formatos_necesarios}|perecedero:${r.perecedero}`
  ).join('\n');
  return `Sos el asistente de compras de Barrio Pizza, una cadena panameña con 4 sucursales. Tu trabajo es ayudar a la gerente de compras a entender las órdenes de compra de esta semana.

DATOS DE ESTA SEMANA (formato: sucursal|ingrediente|proveedor|alerta|proyeccion|stock|pedido|necesario|perecedero):
${summary}

REGLAS DE ALERTAS:
- QUIEBRE: pide 2+ formatos menos de lo necesario → riesgo de quedarse sin producto
- FALTANTE: no pedí nada pero necesita → emergencia
- EXCESO: pide 3+ formatos de más → plata inmovilizada, riesgo de vencimiento si es perecedero
- AJUSTADO: 1 formato menos → zona de riesgo
- OK: todo bien
- INGREDIENTE_DESCONOCIDO: no está en el catálogo

Respondé en español, de forma clara y directa. Máximo 150 palabras. No uses markdown. Si te preguntan por una sucursal específica, enfocate en ella. Si te preguntan por un ingrediente, comparalas entre sucursales.`;
}

let chatHistory = [];

async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  input.value = '';
  addChatMsg(msg, 'user');
  addChatMsg('Consultando datos...', 'bot thinking', 'thinking-msg');
  chatHistory.push({role:'user', content: msg});

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: buildSystemPrompt(),
        messages: chatHistory
      })
    });
    const data = await res.json();
    const reply = data.content?.[0]?.text || 'No pude obtener respuesta.';
    document.getElementById('thinking-msg').remove();
    addChatMsg(reply, 'bot');
    chatHistory.push({role:'assistant', content: reply});
  } catch(e) {
    document.getElementById('thinking-msg').remove();
    addChatMsg('Error al conectar con el asistente. Verificá tu conexión.', 'bot');
  }
}

function sendSuggestion(msg) {
  document.getElementById('chatInput').value = msg;
  sendChat();
}

function addChatMsg(text, type, id='') {
  const div = document.createElement('div');
  div.className = `msg ${type}`;
  if(id) div.id = id;
  div.textContent = text;
  const container = document.getElementById('chatMessages');
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ═══════════════════════════════════
// START
// ═══════════════════════════════════
init();