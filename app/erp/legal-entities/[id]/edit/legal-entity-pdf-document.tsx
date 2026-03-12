import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { LegalEntityForm } from '@/app/lib/definitions';

Font.register({
  family: 'Roboto',
  src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
});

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

export default function LegalEntityPdfDocument({ formData }: { formData: LegalEntityForm }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.title}>Юридическое лицо</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Название:</Text>
            <Text style={styles.value}>{formData.name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Полное:</Text>
            <Text style={styles.value}>{formData.fullname}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>ИНН:</Text>
            <Text style={styles.value}>{formData.inn}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>КПП:</Text>
            <Text style={styles.value}>{formData.kpp}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Юр.адрес:</Text>
            <Text style={styles.value}>{formData.address_legal}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Телефон:</Text>
            <Text style={styles.value}>{formData.phone}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{formData.email}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Контакт:</Text>
            <Text style={styles.value}>{formData.contact}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Покупатель:</Text>
            <Text style={styles.value}>{formData.is_customer ? 'Да' : 'Нет'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Поставщик:</Text>
            <Text style={styles.value}>{formData.is_supplier ? 'Да' : 'Нет'}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text>Документ сгенерирован: {new Date().toLocaleString('ru-RU')}</Text>
        </View>
      </Page>
    </Document>
  );
}