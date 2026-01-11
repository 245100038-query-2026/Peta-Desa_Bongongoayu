var wms_layers = [];

var format_jlnew2_0 = new ol.format.GeoJSON();
var features_jlnew2_0 = format_jlnew2_0.readFeatures(json_jlnew2_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew2_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew2_0.addFeatures(features_jlnew2_0);
var lyr_jlnew2_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew2_0, 
                style: style_jlnew2_0,
                popuplayertitle: 'jl new 2',
                interactive: true,
                title: '<img src="styles/legend/jlnew2_0.png" /> jl new 2'
            });
var format_jlnew1_1 = new ol.format.GeoJSON();
var features_jlnew1_1 = format_jlnew1_1.readFeatures(json_jlnew1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jlnew1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jlnew1_1.addFeatures(features_jlnew1_1);
var lyr_jlnew1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jlnew1_1, 
                style: style_jlnew1_1,
                popuplayertitle: 'jl new 1',
                interactive: true,
                title: '<img src="styles/legend/jlnew1_1.png" /> jl new 1'
            });
var format_11_2 = new ol.format.GeoJSON();
var features_11_2 = format_11_2.readFeatures(json_11_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_11_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_11_2.addFeatures(features_11_2);
var lyr_11_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_11_2, 
                style: style_11_2,
                popuplayertitle: '11',
                interactive: true,
                title: '<img src="styles/legend/11_2.png" /> 11'
            });
var format_10_3 = new ol.format.GeoJSON();
var features_10_3 = format_10_3.readFeatures(json_10_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_10_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10_3.addFeatures(features_10_3);
var lyr_10_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10_3, 
                style: style_10_3,
                popuplayertitle: '10',
                interactive: true,
                title: '<img src="styles/legend/10_3.png" /> 10'
            });
var format_9_4 = new ol.format.GeoJSON();
var features_9_4 = format_9_4.readFeatures(json_9_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_9_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_9_4.addFeatures(features_9_4);
var lyr_9_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_9_4, 
                style: style_9_4,
                popuplayertitle: '9',
                interactive: true,
                title: '<img src="styles/legend/9_4.png" /> 9'
            });
var format_8_5 = new ol.format.GeoJSON();
var features_8_5 = format_8_5.readFeatures(json_8_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_8_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_8_5.addFeatures(features_8_5);
var lyr_8_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_8_5, 
                style: style_8_5,
                popuplayertitle: '8',
                interactive: true,
                title: '<img src="styles/legend/8_5.png" /> 8'
            });
var format_6_6 = new ol.format.GeoJSON();
var features_6_6 = format_6_6.readFeatures(json_6_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_6_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_6_6.addFeatures(features_6_6);
var lyr_6_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_6_6, 
                style: style_6_6,
                popuplayertitle: '6',
                interactive: true,
                title: '<img src="styles/legend/6_6.png" /> 6'
            });
var format_1_7 = new ol.format.GeoJSON();
var features_1_7 = format_1_7.readFeatures(json_1_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1_7.addFeatures(features_1_7);
var lyr_1_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1_7, 
                style: style_1_7,
                popuplayertitle: '1',
                interactive: true,
                title: '<img src="styles/legend/1_7.png" /> 1'
            });

lyr_jlnew2_0.setVisible(true);lyr_jlnew1_1.setVisible(true);lyr_11_2.setVisible(true);lyr_10_3.setVisible(true);lyr_9_4.setVisible(true);lyr_8_5.setVisible(true);lyr_6_6.setVisible(true);lyr_1_7.setVisible(true);
var layersList = [lyr_jlnew2_0,lyr_jlnew1_1,lyr_11_2,lyr_10_3,lyr_9_4,lyr_8_5,lyr_6_6,lyr_1_7];
lyr_jlnew2_0.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'surface': 'surface', });
lyr_jlnew1_1.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'waterway': 'waterway', });
lyr_11_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_10_3.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_9_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'foto': 'foto', });
lyr_8_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'foto': 'foto', });
lyr_6_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', });
lyr_1_7.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jlnew2_0.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', });
lyr_jlnew1_1.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'waterway': 'TextEdit', });
lyr_11_2.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_10_3.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_9_4.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'foto': '', });
lyr_8_5.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'foto': '', });
lyr_6_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', });
lyr_1_7.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jlnew2_0.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'surface': 'no label', });
lyr_jlnew1_1.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'waterway': 'no label', });
lyr_11_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_10_3.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_9_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'foto': 'no label', });
lyr_8_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'foto': 'no label', });
lyr_6_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', });
lyr_1_7.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_1_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});