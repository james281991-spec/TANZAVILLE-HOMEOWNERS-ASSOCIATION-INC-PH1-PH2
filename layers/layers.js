ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([13495502.507837, 1644865.353029, 13496158.403310, 1645259.563026]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_texts_1 = new ol.format.GeoJSON();
var features_texts_1 = format_texts_1.readFeatures(json_texts_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_texts_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_texts_1.addFeatures(features_texts_1);
cluster_texts_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_texts_1
});
var lyr_texts_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_texts_1, 
                style: style_texts_1,
                popuplayertitle: 'texts',
                interactive: true,
                title: 'texts'
            });
var format_TANZAVILLEPH1PH2gmap_2 = new ol.format.GeoJSON();
var features_TANZAVILLEPH1PH2gmap_2 = format_TANZAVILLEPH1PH2gmap_2.readFeatures(json_TANZAVILLEPH1PH2gmap_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANZAVILLEPH1PH2gmap_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANZAVILLEPH1PH2gmap_2.addFeatures(features_TANZAVILLEPH1PH2gmap_2);
var lyr_TANZAVILLEPH1PH2gmap_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANZAVILLEPH1PH2gmap_2, 
                style: style_TANZAVILLEPH1PH2gmap_2,
                popuplayertitle: 'TANZAVILLE PH1&PH2 (gmap)',
                interactive: true,
                title: '<img src="styles/legend/TANZAVILLEPH1PH2gmap_2.png" /> TANZAVILLE PH1&PH2 (gmap)'
            });
var format_TANZAVILLEPH1PH2emap_3 = new ol.format.GeoJSON();
var features_TANZAVILLEPH1PH2emap_3 = format_TANZAVILLEPH1PH2emap_3.readFeatures(json_TANZAVILLEPH1PH2emap_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANZAVILLEPH1PH2emap_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANZAVILLEPH1PH2emap_3.addFeatures(features_TANZAVILLEPH1PH2emap_3);
var lyr_TANZAVILLEPH1PH2emap_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANZAVILLEPH1PH2emap_3, 
                style: style_TANZAVILLEPH1PH2emap_3,
                popuplayertitle: 'TANZAVILLE PH1&PH2(emap)',
                interactive: true,
                title: '<img src="styles/legend/TANZAVILLEPH1PH2emap_3.png" /> TANZAVILLE PH1&PH2(emap)'
            });
var format_BOUNDARYTANZAVILLE123_4 = new ol.format.GeoJSON();
var features_BOUNDARYTANZAVILLE123_4 = format_BOUNDARYTANZAVILLE123_4.readFeatures(json_BOUNDARYTANZAVILLE123_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BOUNDARYTANZAVILLE123_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BOUNDARYTANZAVILLE123_4.addFeatures(features_BOUNDARYTANZAVILLE123_4);
var lyr_BOUNDARYTANZAVILLE123_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BOUNDARYTANZAVILLE123_4, 
                style: style_BOUNDARYTANZAVILLE123_4,
                popuplayertitle: 'BOUNDARY TANZAVILLE 123',
                interactive: true,
                title: '<img src="styles/legend/BOUNDARYTANZAVILLE123_4.png" /> BOUNDARY TANZAVILLE 123'
            });
var format_TANZAVILLECREEK_5 = new ol.format.GeoJSON();
var features_TANZAVILLECREEK_5 = format_TANZAVILLECREEK_5.readFeatures(json_TANZAVILLECREEK_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANZAVILLECREEK_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANZAVILLECREEK_5.addFeatures(features_TANZAVILLECREEK_5);
var lyr_TANZAVILLECREEK_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANZAVILLECREEK_5, 
                style: style_TANZAVILLECREEK_5,
                popuplayertitle: 'TANZAVILLE CREEK',
                interactive: true,
                title: '<img src="styles/legend/TANZAVILLECREEK_5.png" /> TANZAVILLE CREEK'
            });
var format_TANZAVIILLEHOABDRY_6 = new ol.format.GeoJSON();
var features_TANZAVIILLEHOABDRY_6 = format_TANZAVIILLEHOABDRY_6.readFeatures(json_TANZAVIILLEHOABDRY_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TANZAVIILLEHOABDRY_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TANZAVIILLEHOABDRY_6.addFeatures(features_TANZAVIILLEHOABDRY_6);
var lyr_TANZAVIILLEHOABDRY_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TANZAVIILLEHOABDRY_6, 
                style: style_TANZAVIILLEHOABDRY_6,
                popuplayertitle: 'TANZAVIILLE HOA BDRY',
                interactive: true,
                title: '<img src="styles/legend/TANZAVIILLEHOABDRY_6.png" /> TANZAVIILLE HOA BDRY'
            });
var group_TANZAVILLEPH1PH2PH3OS = new ol.layer.Group({
                                layers: [lyr_TANZAVILLEPH1PH2gmap_2,lyr_TANZAVILLEPH1PH2emap_3,lyr_BOUNDARYTANZAVILLE123_4,lyr_TANZAVILLECREEK_5,],
                                fold: 'open',
                                title: 'TANZAVILLE PH1,PH2,PH3-OS'});
var group_TANZAVILLEPHASE12SDPDEVPERMITPLANS6 = new ol.layer.Group({
                                layers: [lyr_texts_1,],
                                fold: 'open',
                                title: 'TANZAVILLE PHASE 1&2 - SDP- DEV PERMIT PLANS- 6'});

lyr_OpenStreetMap_0.setVisible(true);lyr_texts_1.setVisible(true);lyr_TANZAVILLEPH1PH2gmap_2.setVisible(true);lyr_TANZAVILLEPH1PH2emap_3.setVisible(true);lyr_BOUNDARYTANZAVILLE123_4.setVisible(true);lyr_TANZAVILLECREEK_5.setVisible(true);lyr_TANZAVIILLEHOABDRY_6.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_TANZAVILLEPHASE12SDPDEVPERMITPLANS6,group_TANZAVILLEPH1PH2PH3OS,lyr_TANZAVIILLEHOABDRY_6];
lyr_texts_1.set('fieldAliases', {'fid': 'fid', 'handle': 'handle', 'block': 'block', 'etype': 'etype', 'space': 'space', 'layer': 'layer', 'olinetype': 'olinetype', 'linetype': 'linetype', 'color': 'color', 'ocolor': 'ocolor', 'color24': 'color24', 'transparency': 'transparency', 'lweight': 'lweight', 'linewidth': 'linewidth', 'ltscale': 'ltscale', 'visible': 'visible', 'thickness': 'thickness', 'ext': 'ext', 'height': 'height', 'text': 'text', 'angle': 'angle', 'widthscale': 'widthscale', 'oblique': 'oblique', 'style': 'style', 'textgen': 'textgen', 'alignh': 'alignh', 'alignv': 'alignv', 'interlin': 'interlin', });
lyr_TANZAVILLEPH1PH2gmap_2.set('fieldAliases', {'TANZAVILLE': 'TANZAVILLE', });
lyr_TANZAVILLEPH1PH2emap_3.set('fieldAliases', {'TANZAVILLE': 'TANZAVILLE', });
lyr_BOUNDARYTANZAVILLE123_4.set('fieldAliases', {'BOUNDARY T': 'BOUNDARY T', });
lyr_TANZAVILLECREEK_5.set('fieldAliases', {'CREEK': 'CREEK', });
lyr_TANZAVIILLEHOABDRY_6.set('fieldAliases', {'name': 'name', });
lyr_texts_1.set('fieldImages', {'fid': '', 'handle': '', 'block': '', 'etype': '', 'space': '', 'layer': '', 'olinetype': '', 'linetype': '', 'color': '', 'ocolor': '', 'color24': '', 'transparency': '', 'lweight': '', 'linewidth': '', 'ltscale': '', 'visible': '', 'thickness': '', 'ext': '', 'height': '', 'text': '', 'angle': '', 'widthscale': '', 'oblique': '', 'style': '', 'textgen': '', 'alignh': '', 'alignv': '', 'interlin': '', });
lyr_TANZAVILLEPH1PH2gmap_2.set('fieldImages', {'TANZAVILLE': 'TextEdit', });
lyr_TANZAVILLEPH1PH2emap_3.set('fieldImages', {'TANZAVILLE': 'TextEdit', });
lyr_BOUNDARYTANZAVILLE123_4.set('fieldImages', {'BOUNDARY T': 'TextEdit', });
lyr_TANZAVILLECREEK_5.set('fieldImages', {'CREEK': 'TextEdit', });
lyr_TANZAVIILLEHOABDRY_6.set('fieldImages', {'name': 'TextEdit', });
lyr_texts_1.set('fieldLabels', {'fid': 'inline label - visible with data', 'handle': 'inline label - visible with data', 'block': 'inline label - visible with data', 'etype': 'inline label - visible with data', 'space': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'olinetype': 'inline label - visible with data', 'linetype': 'inline label - visible with data', 'color': 'inline label - visible with data', 'ocolor': 'inline label - visible with data', 'color24': 'inline label - visible with data', 'transparency': 'inline label - visible with data', 'lweight': 'inline label - visible with data', 'linewidth': 'inline label - visible with data', 'ltscale': 'inline label - visible with data', 'visible': 'inline label - visible with data', 'thickness': 'inline label - visible with data', 'ext': 'inline label - visible with data', 'height': 'inline label - visible with data', 'text': 'inline label - visible with data', 'angle': 'inline label - visible with data', 'widthscale': 'inline label - visible with data', 'oblique': 'inline label - visible with data', 'style': 'inline label - visible with data', 'textgen': 'inline label - visible with data', 'alignh': 'inline label - visible with data', 'alignv': 'inline label - visible with data', 'interlin': 'inline label - visible with data', });
lyr_TANZAVILLEPH1PH2gmap_2.set('fieldLabels', {'TANZAVILLE': 'inline label - visible with data', });
lyr_TANZAVILLEPH1PH2emap_3.set('fieldLabels', {'TANZAVILLE': 'inline label - visible with data', });
lyr_BOUNDARYTANZAVILLE123_4.set('fieldLabels', {'BOUNDARY T': 'inline label - visible with data', });
lyr_TANZAVILLECREEK_5.set('fieldLabels', {'CREEK': 'inline label - visible with data', });
lyr_TANZAVIILLEHOABDRY_6.set('fieldLabels', {'name': 'inline label - visible with data', });
lyr_TANZAVIILLEHOABDRY_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});