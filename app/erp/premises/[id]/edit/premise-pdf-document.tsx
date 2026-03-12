import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { Font } from '@react-pdf/renderer';

Font.register({
  family: 'Arial',
  src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
})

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
  text: {
    fontFamily: 'Arial',
    fontSize: 12,
  },
});

export interface PdfFormData {
  id: string;
  name: string;
  description: string;
  cadastral_number: string;
  square: number;
  address: string;
  address_alt?: string;
  type: string;
  status: string;
  status_until: Date;
  region_id: string;
  owner_id: string;
  operator_id: string;
  section_id: string;
  tenant_id: string;
  username?: string;
  author_id: string;
  editor_id: string;
  date_created?: Date;
  region_name: string;
  owner_name: string;
  operator_name: string;
  section_name: string;
  user_tags: string[] | null;
  access_tags: string[] | null;
}

export default function PdfDocument({ formData }: { formData: PdfFormData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.text}>Название: {formData.name}</Text>
          <Text style={styles.text}>Кадастровый номер: {formData.cadastral_number}</Text>
          <Text style={styles.text}>Адрес: {formData.address}</Text>
          <Text style={styles.text}>Площадь: {formData.square} кв.м.</Text>
          <Text style={styles.text}>Тип: {formData.type}</Text>
          <Text style={styles.text}>Статус: {formData.status}</Text>
          <Text style={styles.text}>Статус действует до: {formData.status_until?.toLocaleDateString()}</Text>
          <Text style={styles.text}>Регион: {formData.region_name}</Text>
          <Text style={styles.text}>Владелец: {formData.owner_name}</Text>
          <Text style={styles.text}>Оператор: {formData.operator_name}</Text>
          <Text style={styles.text}>Раздел: {formData.section_name}</Text>
        </View>
      </Page>
    </Document>
  );
}
