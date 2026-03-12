import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

Font.register({
  family: 'Roboto',
  src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
});

import { FormData } from "./location-edit-form";

// Создаем стили для PDF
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
    fontSize: 16,
    marginBottom: 10,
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
});

export default function PdfDocument({ formData }: { formData: FormData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.title}>Локация</Text>
          <Text style={styles.header}>Основная информация</Text>
          <Text style={styles.text}>Название: {formData.name}</Text>
          <Text style={styles.text}>Раздел: {formData.section_name}</Text>
          {formData.timestamptz && (
            <Text style={styles.text}>Дата изменения: {new Date(formData.timestamptz).toLocaleString('ru-RU')}</Text>
          )}
          {formData.username && (
            <Text style={styles.text}>Последнее изменение: {formData.username}</Text>
          )}
        </View>
      </Page>
    </Document>
  );
}