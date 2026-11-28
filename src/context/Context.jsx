import React, {useState} from 'react';
import MensajeIngles from './../language/en.json';
import MensajeFrances from './../language/fr.json';
import {IntlProvider} from 'react-intl';

const langContext = React.createContext();


const LangProvider = ({children}) => {
    let localePorDefecto = 'fr-FR';
    let mensajesPorDefecto = MensajeFrances;
    const lang = localStorage.getItem('lang');

    if(lang){
        localePorDefecto = lang

        if(lang === 'en-US'){
            mensajesPorDefecto = MensajeIngles;
        } else if(lang === 'fr-FR'){
            mensajesPorDefecto = MensajeFrances;
        } else {
            localePorDefecto = 'fr-FR'
            mensajesPorDefecto = MensajeFrances;
        }
    }

    const [mensaje, setMensaje] = useState(mensajesPorDefecto);
    const [locale, setLocale] = useState(localePorDefecto);

    const selectLanguage = (language) =>{
        switch (language) {
            case 'en-US':
                setMensaje(MensajeIngles);
                setLocale('en-US');
                localStorage.setItem('lang', 'en-US');
                break;
            case 'fr-FR':
                setMensaje(MensajeFrances);
                setLocale('fr-FR');
                localStorage.setItem('lang', 'fr-FR');
                break;
            default:
                setMensaje(MensajeIngles);
                setLocale('en-US');
                localStorage.setItem('lang', 'en-US');
        }
    }
    return (
        <langContext.Provider value={{selectLanguage: selectLanguage}}>
            <IntlProvider locale={locale} messages={mensaje}>
                {children}
            </IntlProvider>
        </langContext.Provider>
    );
};

export {LangProvider, langContext};