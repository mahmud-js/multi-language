import React from 'react';
import { useTranslation } from 'react-i18next';
import './i18n';

export default function App(){
  const { t, i18n } = useTranslation();
  const name='মাহমুদ';
  const items=3;

  return (
    <div style={{padding:40, textAlign:'center'}}>
      <h1>{t('greeting', { name })}</h1>
      <p>{t('items', { count: items })}</p>

      <button onClick={() => i18n.changeLanguage('bn')}>বাংলা</button>
      <button onClick={() => i18n.changeLanguage('en')}>English</button>
    </div>
  );
}
