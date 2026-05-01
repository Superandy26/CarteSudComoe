var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Regionmaritime_2 = new ol.format.GeoJSON();
var features_Regionmaritime_2 = format_Regionmaritime_2.readFeatures(json_Regionmaritime_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Regionmaritime_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Regionmaritime_2.addFeatures(features_Regionmaritime_2);
var lyr_Regionmaritime_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Regionmaritime_2, 
                style: style_Regionmaritime_2,
                popuplayertitle: 'Region maritime',
                interactive: false,
                title: '<img src="styles/legend/Regionmaritime_2.png" /> Region maritime'
            });
var format_Couverturesanitaire_3 = new ol.format.GeoJSON();
var features_Couverturesanitaire_3 = format_Couverturesanitaire_3.readFeatures(json_Couverturesanitaire_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Couverturesanitaire_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Couverturesanitaire_3.addFeatures(features_Couverturesanitaire_3);
var lyr_Couverturesanitaire_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Couverturesanitaire_3, 
                style: style_Couverturesanitaire_3,
                popuplayertitle: 'Couverture sanitaire',
                interactive: false,
                title: '<img src="styles/legend/Couverturesanitaire_3.png" /> Couverture sanitaire'
            });
var format_Localite_4 = new ol.format.GeoJSON();
var features_Localite_4 = format_Localite_4.readFeatures(json_Localite_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localite_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localite_4.addFeatures(features_Localite_4);
var lyr_Localite_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localite_4, 
                style: style_Localite_4,
                popuplayertitle: 'Localite',
                interactive: true,
    title: 'Localite<br />\
    <img src="styles/legend/Localite_4_0.png" /> national_capital<br />\
    <img src="styles/legend/Localite_4_1.png" /> city<br />\
    <img src="styles/legend/Localite_4_2.png" /> village<br />' });
var format_Centredesante_5 = new ol.format.GeoJSON();
var features_Centredesante_5 = format_Centredesante_5.readFeatures(json_Centredesante_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centredesante_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centredesante_5.addFeatures(features_Centredesante_5);
cluster_Centredesante_5 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Centredesante_5
});
var lyr_Centredesante_5 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Centredesante_5, 
                style: style_Centredesante_5,
                popuplayertitle: 'Centre de sante',
                interactive: true,
    title: 'Centre de sante<br />\
    <img src="styles/legend/Centredesante_5_0.png" /> clinic<br />\
    <img src="styles/legend/Centredesante_5_1.png" /> hospital<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_Regionmaritime_2.setVisible(true);lyr_Couverturesanitaire_3.setVisible(true);lyr_Localite_4.setVisible(true);lyr_Centredesante_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatellite_1,lyr_Regionmaritime_2,lyr_Couverturesanitaire_3,lyr_Localite_4,lyr_Centredesante_5];
lyr_Regionmaritime_2.set('fieldAliases', {'GID_1': 'GID_1', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'NAME_1': 'NAME_1', 'VARNAME_1': 'VARNAME_1', 'NL_NAME_1': 'NL_NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'CC_1': 'CC_1', 'HASC_1': 'HASC_1', 'ISO_1': 'ISO_1', });
lyr_Couverturesanitaire_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_Localite_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'population': 'population', 'name': 'name', });
lyr_Centredesante_5.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_Regionmaritime_2.set('fieldImages', {'GID_1': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'CC_1': 'TextEdit', 'HASC_1': 'TextEdit', 'ISO_1': 'TextEdit', });
lyr_Couverturesanitaire_3.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_Localite_4.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'population': 'TextEdit', 'name': 'TextEdit', });
lyr_Centredesante_5.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_Regionmaritime_2.set('fieldLabels', {'GID_1': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'NAME_1': 'no label', 'VARNAME_1': 'no label', 'NL_NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'CC_1': 'no label', 'HASC_1': 'no label', 'ISO_1': 'no label', });
lyr_Couverturesanitaire_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', });
lyr_Localite_4.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'population': 'no label', 'name': 'no label', });
lyr_Centredesante_5.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'inline label - always visible', });
lyr_Centredesante_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});