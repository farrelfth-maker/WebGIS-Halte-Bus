var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_AreaTerjangkau800m_1 = new ol.format.GeoJSON();
var features_AreaTerjangkau800m_1 = format_AreaTerjangkau800m_1.readFeatures(json_AreaTerjangkau800m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaTerjangkau800m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaTerjangkau800m_1.addFeatures(features_AreaTerjangkau800m_1);
var lyr_AreaTerjangkau800m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaTerjangkau800m_1, 
                style: style_AreaTerjangkau800m_1,
                popuplayertitle: 'Area Terjangkau 800m',
                interactive: true,
                title: '<img src="styles/legend/AreaTerjangkau800m_1.png" /> Area Terjangkau 800m'
            });
var format_AreaTerjangkau400m_2 = new ol.format.GeoJSON();
var features_AreaTerjangkau400m_2 = format_AreaTerjangkau400m_2.readFeatures(json_AreaTerjangkau400m_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaTerjangkau400m_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaTerjangkau400m_2.addFeatures(features_AreaTerjangkau400m_2);
var lyr_AreaTerjangkau400m_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaTerjangkau400m_2, 
                style: style_AreaTerjangkau400m_2,
                popuplayertitle: 'Area Terjangkau 400m',
                interactive: true,
                title: '<img src="styles/legend/AreaTerjangkau400m_2.png" /> Area Terjangkau 400m'
            });
var format_Halte_Fixbisa_3 = new ol.format.GeoJSON();
var features_Halte_Fixbisa_3 = format_Halte_Fixbisa_3.readFeatures(json_Halte_Fixbisa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_Fixbisa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_Fixbisa_3.addFeatures(features_Halte_Fixbisa_3);
var lyr_Halte_Fixbisa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_Fixbisa_3, 
                style: style_Halte_Fixbisa_3,
                popuplayertitle: 'Halte_Fix bisa',
                interactive: true,
                title: '<img src="styles/legend/Halte_Fixbisa_3.png" /> Halte_Fix bisa'
            });

lyr_OSMStandard_0.setVisible(true);lyr_AreaTerjangkau800m_1.setVisible(true);lyr_AreaTerjangkau400m_2.setVisible(true);lyr_Halte_Fixbisa_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_AreaTerjangkau800m_1,lyr_AreaTerjangkau400m_2,lyr_Halte_Fixbisa_3];
lyr_AreaTerjangkau800m_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'ID': 'ID', 'type': 'type', 'start': 'start', 'LUAS': 'LUAS', 'Persentase': 'Persentase', });
lyr_AreaTerjangkau400m_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'ID': 'ID', 'type': 'type', 'start': 'start', });
lyr_Halte_Fixbisa_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nama Halte': 'Nama Halte', 'Jenis': 'Jenis', 'foto': 'foto', });
lyr_AreaTerjangkau800m_1.set('fieldImages', {'fid': '', 'OBJECTID': '', 'Name': '', 'REMARK': '', 'ID': '', 'type': '', 'start': '', 'LUAS': '', 'Persentase': '', });
lyr_AreaTerjangkau400m_2.set('fieldImages', {'fid': '', 'OBJECTID': '', 'Name': '', 'REMARK': '', 'ID': '', 'type': '', 'start': '', });
lyr_Halte_Fixbisa_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Nama Halte': 'TextEdit', 'Jenis': 'TextEdit', 'foto': 'ExternalResource', });
lyr_AreaTerjangkau800m_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'ID': 'no label', 'type': 'no label', 'start': 'no label', 'LUAS': 'no label', 'Persentase': 'no label', });
lyr_AreaTerjangkau400m_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'ID': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Halte_Fixbisa_3.set('fieldLabels', {'OBJECTID': 'no label', 'Nama Halte': 'inline label - always visible', 'Jenis': 'inline label - always visible', 'foto': 'no label', });
lyr_Halte_Fixbisa_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});