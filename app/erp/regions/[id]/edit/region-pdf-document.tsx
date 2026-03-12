import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { RegionForm } from '@/app/lib/definitions';

Font.register({
  family: 'Roboto',
  src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
});

// Стили для PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    padding: 30,
    fontSize: 12,
  },
  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1,
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 18,
    marginBottom: 15,
    fontWeight: 'bold',
  },
  text: {
    fontFamily: 'Roboto',
    fontSize: 12,
    marginBottom: 6,
  },
  header: {
    fontFamily: 'Roboto',
    fontSize: 14,
    marginBottom: 15,
    fontWeight: 'bold',
    borderBottom: 1,
    borderBottomColor: '#333',
    paddingBottom: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontFamily: 'Roboto',
    fontSize: 11,
    color: '#666',
    fontWeight: 'medium',
  },
  value: {
    fontFamily: 'Roboto',
    fontSize: 12,
    color: '#000',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: 'center',
    fontSize: 10,
    color: '#999',
    borderTop: 1,
    borderTopColor: '#ddd',
    paddingTop: 10,
  },
});

export default function RegionPdfDocument({ region }: { region: RegionForm }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.title}>Регион РФ</Text>
          
          <View style={styles.row}>
            <Text style={styles.label}>Название:</Text>
            <Text style={styles.value}>{region.name}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.label}>Столица:</Text>
            <Text style={styles.value}>{region.capital}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.label}>Округ:</Text>
            <Text style={styles.value}>{region.area}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.label}>Код:</Text>
            <Text style={styles.value}>{region.code}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.label}>Раздел:</Text>
            <Text style={styles.value}>{region.section_name}</Text>
          </View>
          
          {region.timestamptz && (
            <View style={styles.row}>
              <Text style={styles.label}>Дата изменения:</Text>
              <Text style={styles.value}>{new Date(region.timestamptz).toLocaleString('ru-RU')}</Text>
            </View>
          )}
          
          {region.username && (
            <View style={styles.row}>
              <Text style={styles.label}>Последнее изменение:</Text>
              <Text style={styles.value}>{region.username}</Text>
            </View>
          )}
          
          {region.date && (
            <View style={styles.row}>
              <Text style={styles.label}>Дата создания:</Text>
              <Text style={styles.value}>{new Date(region.date).toLocaleDateString('ru-RU')}</Text>
            </View>
          )}
        </View>
        
        <View style={styles.footer}>
          <Text>Документ сгенерирован: {new Date().toLocaleString('ru-RU')}</Text>
        </View>
      </Page>
    </Document>
  );
}
