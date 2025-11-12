var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Lab05_AFBClab5_tablero_hipervinculos_1 = new ol.format.GeoJSON();
var features_Lab05_AFBClab5_tablero_hipervinculos_1 = format_Lab05_AFBClab5_tablero_hipervinculos_1.readFeatures(json_Lab05_AFBClab5_tablero_hipervinculos_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lab05_AFBClab5_tablero_hipervinculos_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lab05_AFBClab5_tablero_hipervinculos_1.addFeatures(features_Lab05_AFBClab5_tablero_hipervinculos_1);
var lyr_Lab05_AFBClab5_tablero_hipervinculos_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lab05_AFBClab5_tablero_hipervinculos_1, 
                style: style_Lab05_AFBClab5_tablero_hipervinculos_1,
                popuplayertitle: 'Lab05_AFBC — lab5_tablero_hipervinculos',
                interactive: true,
                title: '<img src="styles/legend/Lab05_AFBClab5_tablero_hipervinculos_1.png" /> Lab05_AFBC — lab5_tablero_hipervinculos'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Lab05_AFBClab5_tablero_hipervinculos_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Lab05_AFBClab5_tablero_hipervinculos_1];
lyr_Lab05_AFBClab5_tablero_hipervinculos_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'Nombre del Departamento', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'hiper_text': 'Información del Departamento', 'hiper_video': 'Video Informativo', 'hiper_imagen': 'hiper_imagen', 'hiper_escri': 'Ubicación del Departamento', });
lyr_Lab05_AFBClab5_tablero_hipervinculos_1.set('fieldImages', {'fid': 'Hidden', 'NOMBDEP': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDDP': 'Hidden', 'HECTARES': 'Hidden', 'hiper_text': 'TextEdit', 'hiper_video': 'TextEdit', 'hiper_imagen': 'Hidden', 'hiper_escri': 'ExternalResource', });
lyr_Lab05_AFBClab5_tablero_hipervinculos_1.set('fieldLabels', {'NOMBDEP': 'header label - always visible', 'hiper_text': 'header label - always visible', 'hiper_video': 'header label - always visible', 'hiper_escri': 'header label - always visible', });
lyr_Lab05_AFBClab5_tablero_hipervinculos_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});