import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

import { Font } from '@react-pdf/renderer';
Font.register({
  family: 'Arial',
  src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
})

import { FormData } from "./person-edit-form";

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
  header: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontFamily: 'Arial',
    fontSize: 12,
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
  },
});

export default function PdfDocument({ formData }: { formData: FormData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.header}>Карточка сотрудника</Text>
          
          <View style={{ marginBottom: 5 }}>
            <Text style={styles.text}>
              <Text style={styles.label}>Название: </Text>
              {formData.name}
            </Text>
          </View>
          
          <View style={{ marginBottom: 5 }}>
            <Text style={styles.text}>
              <Text style={styles.label}>Профессия: </Text>
              {formData.profession || 'Не указана'}
            </Text>
          </View>
          
          <View style={{ marginBottom: 5 }}>
            <Text style={styles.text}>
              <Text style={styles.label}>Табельный номер: </Text>
              {formData.tabel_number || 'Не присвоен'}
            </Text>
          </View>
          
          <View style={{ marginBottom: 5 }}>
            <Text style={styles.text}>
              <Text style={styles.label}>Пользователь: </Text>
              {formData.person_user_name || 'Не привязан'}
            </Text>
          </View>
          
          <View style={{ marginBottom: 5 }}>
            <Text style={styles.text}>
              <Text style={styles.label}>Раздел: </Text>
              {formData.section_name || ''}
            </Text>
          </View>
          
        </View>
      </Page>
    </Document>
  );
}