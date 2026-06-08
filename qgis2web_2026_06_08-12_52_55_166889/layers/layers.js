var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_VOLUMEN_JACARANDAS_1 = new ol.format.GeoJSON();
var features_VOLUMEN_JACARANDAS_1 = format_VOLUMEN_JACARANDAS_1.readFeatures(json_VOLUMEN_JACARANDAS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VOLUMEN_JACARANDAS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VOLUMEN_JACARANDAS_1.addFeatures(features_VOLUMEN_JACARANDAS_1);
var lyr_VOLUMEN_JACARANDAS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VOLUMEN_JACARANDAS_1, 
                style: style_VOLUMEN_JACARANDAS_1,
                popuplayertitle: 'VOLUMEN_JACARANDAS',
                interactive: true,
                title: '<img src="styles/legend/VOLUMEN_JACARANDAS_1.png" /> VOLUMEN_JACARANDAS'
            });
var format_PinosRehechorehecho_2 = new ol.format.GeoJSON();
var features_PinosRehechorehecho_2 = format_PinosRehechorehecho_2.readFeatures(json_PinosRehechorehecho_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PinosRehechorehecho_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PinosRehechorehecho_2.addFeatures(features_PinosRehechorehecho_2);
var lyr_PinosRehechorehecho_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PinosRehechorehecho_2, 
                style: style_PinosRehechorehecho_2,
                popuplayertitle: 'Pinos Rehecho — rehecho',
                interactive: true,
                title: '<img src="styles/legend/PinosRehechorehecho_2.png" /> Pinos Rehecho — rehecho'
            });
var format_FresnosRehechorehecho_3 = new ol.format.GeoJSON();
var features_FresnosRehechorehecho_3 = format_FresnosRehechorehecho_3.readFeatures(json_FresnosRehechorehecho_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FresnosRehechorehecho_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FresnosRehechorehecho_3.addFeatures(features_FresnosRehechorehecho_3);
var lyr_FresnosRehechorehecho_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FresnosRehechorehecho_3, 
                style: style_FresnosRehechorehecho_3,
                popuplayertitle: 'Fresnos Rehecho — rehecho',
                interactive: true,
                title: '<img src="styles/legend/FresnosRehechorehecho_3.png" /> Fresnos Rehecho — rehecho'
            });
var format_Cedros_volumencedros_volumen_4 = new ol.format.GeoJSON();
var features_Cedros_volumencedros_volumen_4 = format_Cedros_volumencedros_volumen_4.readFeatures(json_Cedros_volumencedros_volumen_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cedros_volumencedros_volumen_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cedros_volumencedros_volumen_4.addFeatures(features_Cedros_volumencedros_volumen_4);
var lyr_Cedros_volumencedros_volumen_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cedros_volumencedros_volumen_4, 
                style: style_Cedros_volumencedros_volumen_4,
                popuplayertitle: 'Cedros_volumen — cedros_volumen',
                interactive: true,
                title: '<img src="styles/legend/Cedros_volumencedros_volumen_4.png" /> Cedros_volumen — cedros_volumen'
            });
var format_CasuarinasVolT_5 = new ol.format.GeoJSON();
var features_CasuarinasVolT_5 = format_CasuarinasVolT_5.readFeatures(json_CasuarinasVolT_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasuarinasVolT_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasuarinasVolT_5.addFeatures(features_CasuarinasVolT_5);
var lyr_CasuarinasVolT_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasuarinasVolT_5, 
                style: style_CasuarinasVolT_5,
                popuplayertitle: 'CasuarinasVolT',
                interactive: true,
    title: 'CasuarinasVolT<br />\
    <img src="styles/legend/CasuarinasVolT_5_0.png" /> 6.5 - 15.4<br />\
    <img src="styles/legend/CasuarinasVolT_5_1.png" /> 15.4 - 18.2<br />\
    <img src="styles/legend/CasuarinasVolT_5_2.png" /> 18.2 - 20.7<br />\
    <img src="styles/legend/CasuarinasVolT_5_3.png" /> 20.7 - 24.7<br />\
    <img src="styles/legend/CasuarinasVolT_5_4.png" /> 24.7 - 30.7<br />' });
var format_Mapa_de_alturas_6 = new ol.format.GeoJSON();
var features_Mapa_de_alturas_6 = format_Mapa_de_alturas_6.readFeatures(json_Mapa_de_alturas_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapa_de_alturas_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapa_de_alturas_6.addFeatures(features_Mapa_de_alturas_6);
var lyr_Mapa_de_alturas_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapa_de_alturas_6, 
                style: style_Mapa_de_alturas_6,
                popuplayertitle: 'Mapa_ de_ alturas',
                interactive: true,
    title: 'Mapa_ de_ alturas<br />\
    <img src="styles/legend/Mapa_de_alturas_6_0.png" /> 3.5 - 9<br />\
    <img src="styles/legend/Mapa_de_alturas_6_1.png" /> 9 - 13<br />\
    <img src="styles/legend/Mapa_de_alturas_6_2.png" /> 13 - 15<br />\
    <img src="styles/legend/Mapa_de_alturas_6_3.png" /> 15 - 18<br />\
    <img src="styles/legend/Mapa_de_alturas_6_4.png" /> 18 - 30.7<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_VOLUMEN_JACARANDAS_1.setVisible(true);lyr_PinosRehechorehecho_2.setVisible(true);lyr_FresnosRehechorehecho_3.setVisible(true);lyr_Cedros_volumencedros_volumen_4.setVisible(true);lyr_CasuarinasVolT_5.setVisible(true);lyr_Mapa_de_alturas_6.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_VOLUMEN_JACARANDAS_1,lyr_PinosRehechorehecho_2,lyr_FresnosRehechorehecho_3,lyr_Cedros_volumencedros_volumen_4,lyr_CasuarinasVolT_5,lyr_Mapa_de_alturas_6];
lyr_VOLUMEN_JACARANDAS_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'H': 'H', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'ESPECIE': 'ESPECIE', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_PinosRehechorehecho_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE ': 'ESPECIE ', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_FresnosRehechorehecho_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_Cedros_volumencedros_volumen_4.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_CasuarinasVolT_5.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_Mapa_de_alturas_6.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_VOLUMEN_JACARANDAS_1.set('fieldImages', {'fid': '', 'ID': '', 'H': '', 'DN_cm': '', 'DB_cm': '', 'ESPECIE': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_PinosRehechorehecho_2.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE ': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_FresnosRehechorehecho_3.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_Cedros_volumencedros_volumen_4.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_CasuarinasVolT_5.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_Mapa_de_alturas_6.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_VOLUMEN_JACARANDAS_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'H': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'ESPECIE': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_PinosRehechorehecho_2.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE ': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_FresnosRehechorehecho_3.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_Cedros_volumencedros_volumen_4.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_CasuarinasVolT_5.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_Mapa_de_alturas_6.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Mapa_de_alturas_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});