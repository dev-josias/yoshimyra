import type { Language } from "./links";

export const sections = [
  "reading", "ios", "android", "sharing", "deletion", "contact",
] as const;

type Policy = {
  title: string;
  date: string;
  summary: string;
  contents: string;
  site: string;
  back: string;
  details: Record<(typeof sections)[number], [string, ...string[]]>;
};

export const policies = {
  fr: {
    title: "Politique de confidentialité",
    date: "Mise à jour le 25 décembre 2026",
    summary: "Vous pouvez lire la Bible hors ligne, sans compte. Votre historique de lecture et la liste des applications que vous choisissez de mettre en pause restent privés. L’application ne les transmet pas à Yoshimyra.",
    contents: "Sur cette page",
    site: "Confidentialité du site Yoshimyra",
    back: "Haut de page",
    details: {
      reading: [
        "Vos données de lecture",
        "Yoshimyra SARL, à Rabat au Maroc, édite Parole d’abord pour iOS et Android. L’application ne contient ni publicité, ni outil de mesure d’audience, ni dispositif de suivi publicitaire. Nous ne vendons pas vos données.",
        "Pour reprendre votre lecture et suivre vos objectifs, l’application conserve dans son espace privé sur l’appareil la langue, l’édition biblique, les préférences d’affichage, la position de lecture, les favoris et les surlignages. Elle enregistre aussi les horaires, les rappels, le temps de lecture active, les passages validés, les jours de réussite et les accès d’urgence.",
        "Ces choix peuvent révéler vos convictions religieuses. L’application ne les utilise pas pour établir un profil. Elle mesure le temps où le lecteur est actif, sans caméra ni microphone. Vous pouvez toujours lire sans activer la pause des applications ou les notifications.",
      ],
      ios: [
        "Pause des applications sur iPhone et iPad",
        "Si vous activez la pause, Temps d’écran d’Apple vous permet de choisir les applications concernées. iOS fournit des identifiants opaques. Parole d’abord ne reçoit pas le contenu de ces applications et ne tient pas de journal de leur utilisation.",
        "L’application et ses extensions partagent sur l’appareil la sélection, les horaires, la langue et l’état des créneaux, pour afficher ou lever la pause et ouvrir le lecteur à votre demande. Cet espace partagé est exclu des sauvegardes. Vous pouvez retirer l’autorisation dans les réglages Temps d’écran.",
      ],
      android: [
        "Pause des applications sur Android",
        "Pour afficher le sélecteur, l’application consulte localement les applications que vous pouvez ouvrir. Elle enregistre les identifiants de celles que vous choisissez. Pendant une session que vous démarrez, l’accès aux données d’utilisation permet de repérer les passages au premier plan et de reconnaître une application sélectionnée.",
        "L’autorisation d’affichage par-dessus les autres applications permet de proposer la lecture ou un accès d’urgence. Le service ne conserve aucun historique d’utilisation des autres applications et ne lit ni votre écran ni vos saisies. Aucun de ces événements n’est transmis à Yoshimyra.",
        "Vous pouvez arrêter la session dans l’application ou depuis sa notification lorsqu’elle est visible. Les deux accès se révoquent dans les accès spéciaux des réglages Android. Après un redémarrage, un rappel peut être reprogrammé. La pause nécessite une nouvelle action de votre part.",
      ],
      sharing: [
        "Rappels, copies et partage",
        "Les rappels sont programmés sur l’appareil. Vous pouvez les désactiver dans l’application et gérer leur visibilité sur l’écran verrouillé dans les réglages du système.",
        "Si vous copiez un verset, le texte, sa référence, l’édition et les éventuels crédits rejoignent le presse-papiers du système. Depuis l’aide, vous pouvez aussi copier ou partager un diagnostic avec la version de l’application, le système, l’état de la pause et, selon la plateforme, la langue, l’édition ou le nombre d’éditions. Il ne contient ni vos passages lus ni la liste des applications choisies.",
        "Le presse-papiers, les destinataires et les services de partage que vous choisissez peuvent conserver ces copies. Quand vous ouvrez un lien, notamment vers une source biblique ou cette politique, le navigateur contacte le site concerné. Ses propres règles de confidentialité s’appliquent.",
      ],
      deletion: [
        "Conservation et effacement",
        "Les données de lecture restent sur votre appareil jusqu’à leur suppression. Arrêter la pause conserve votre sélection. Pour réinitialiser l’application, ouvrez Réglages → Effacer mes données, puis confirmez. Cette action arrête la pause, annule les rappels et supprime vos données locales. En cas d’échec, révoquez les autorisations système et réessayez. Vous pouvez aussi désinstaller l’application.",
        "Les sauvegardes de votre iPhone ou iPad peuvent inclure les données de lecture et les préférences. Sur Android, l’application exclut ses préférences des sauvegardes et du transfert système. L’effacement local ne retire pas les anciennes sauvegardes ni les copies déjà partagées. Gérez-les auprès du service concerné.",
      ],
      contact: [
        "Vos questions et demandes",
        "Pour toute question ou demande d’accès, de rectification ou de suppression, écrivez à Yoshimyra SARL. Si vous nous contactez, nous utilisons votre adresse, votre message et les pièces jointes que vous choisissez d’envoyer pour traiter votre demande. Évitez de joindre des informations personnelles inutiles. Nous ne pouvons pas consulter ou effacer à distance votre historique local.",
        "Nous publierons ici les modifications de cette politique avec leur date de mise à jour.",
      ],
    },
  },
  en: {
    title: "Privacy Policy",
    date: "Updated December 25, 2026",
    summary: "You can read the Bible offline without an account. Your reading history and the list of apps you choose to pause stay private. The app does not send them to Yoshimyra.",
    contents: "On this page",
    site: "Yoshimyra website privacy policy",
    back: "Back to top",
    details: {
      reading: [
        "Your reading data",
        "Yoshimyra SARL, based in Rabat, Morocco, publishes Word First for iOS and Android. The app contains no ads, analytics tools or advertising trackers. We do not sell your data.",
        "To help you pick up where you left off and track your goals, the app saves your language, Bible edition, display preferences, reading position, favorites and highlights in its private storage on your device. It also records your schedules, reminders, active reading time, passages you confirm as read, days you reach your goal and uses of emergency access.",
        "These choices may reveal your religious beliefs. The app does not use them to build a profile of you. It measures how long the reader is active without using your camera or microphone. You can always read without enabling app breaks or notifications.",
      ],
      ios: [
        "App breaks on iPhone and iPad",
        "If you enable app breaks, Apple’s Screen Time lets you choose which apps to pause. iOS provides identifiers that conceal the apps’ identities. Word First does not receive any content from those apps or keep a log of how you use them.",
        "The app and its extensions share your selection, schedules, language and the status of each time slot on your device. This lets them show or lift an app break and open the reader at your request. Backups exclude this shared storage. You can revoke permission in Screen Time settings.",
      ],
      android: [
        "App breaks on Android",
        "To display the app picker, Word First checks which apps you can open on your device. It saves the identifiers of the apps you select. During a session you start, usage access lets Word First detect when an app comes to the foreground and check whether you selected it.",
        "Permission to display over other apps lets Word First offer you a choice between reading and emergency access. The service does not keep a history of how you use other apps or read your screen or what you type. It sends none of these events to Yoshimyra.",
        "You can stop the session in the app or from its notification when visible. You can revoke both permissions under Special app access in Android settings. After a restart, the app may reschedule a reminder. You need to start the app break again yourself.",
      ],
      sharing: [
        "Reminders, copying and sharing",
        "The app schedules reminders on your device. You can turn them off in the app and control whether they appear on your lock screen in your device settings.",
        "When you copy a verse, its text, reference, edition and any credits go to your device’s clipboard. From Help, you can also copy or share a diagnostic report. It includes the app version, operating system, app break status and, depending on your platform, the language, edition or number of editions. It excludes the passages you read and the list of apps you selected.",
        "Your clipboard, the recipients and the sharing services you choose may retain these copies. When you open a link, including a link to a Bible source or this policy, your browser contacts the relevant website. That site’s privacy rules apply.",
      ],
      deletion: [
        "Data retention and deletion",
        "Your reading data stays on your device until you delete it. Stopping an app break keeps your selection. To reset the app, go to Settings → Erase my data on iOS or Settings → Clear local data on Android, then confirm. This stops the app break, cancels reminders and deletes your local data. If the reset fails, revoke the permissions in your device settings and try again. You can also uninstall the app.",
        "Your iPhone or iPad backups may include your reading data and preferences. On Android, the app excludes its preferences from backups and system transfers. Deleting local data leaves earlier backups and copies you have already shared intact. You can manage those copies through the relevant service.",
      ],
      contact: [
        "Questions and requests",
        "Write to Yoshimyra SARL with any questions or to request access to your data, a correction or deletion. If you contact us, we use your email address, message and any attachments you choose to send to handle your request. Please leave out any personal information we do not need. We cannot view or erase your local reading history remotely.",
        "We will post any changes to this policy here, along with the date of the update.",
      ],
    },
  },
  es: {
    title: "Política de privacidad",
    date: "Actualizada el 25 de diciembre de 2026",
    summary: "Puedes leer la Biblia sin conexión y sin crear una cuenta. Tu historial de lectura y la lista de aplicaciones que eliges poner en pausa son privados. La aplicación no envía estos datos a Yoshimyra.",
    contents: "En esta página",
    site: "Política de privacidad del sitio web de Yoshimyra (en francés)",
    back: "Volver arriba",
    details: {
      reading: [
        "Tus datos de lectura",
        "Yoshimyra SARL, con sede en Rabat, Marruecos, publica Primero la Palabra para iOS y Android. La aplicación no incluye anuncios, herramientas de medición de audiencia ni mecanismos de seguimiento publicitario. No vendemos tus datos.",
        "Para que puedas retomar la lectura y seguir tu progreso, la aplicación guarda en su espacio privado del dispositivo el idioma, la edición de la Biblia, las preferencias de visualización, la posición de lectura, los favoritos y los pasajes resaltados. También registra los horarios, los recordatorios, el tiempo de lectura activa, los pasajes que confirmas como leídos, los días en que alcanzas tu meta y las veces que usas el acceso de emergencia.",
        "Estas elecciones pueden revelar tus creencias religiosas. La aplicación no las utiliza para crear un perfil sobre ti. Mide el tiempo que el lector permanece activo sin usar la cámara ni el micrófono. Siempre puedes leer sin activar la pausa de aplicaciones ni las notificaciones.",
      ],
      ios: [
        "Pausa de aplicaciones en el iPhone y el iPad",
        "Si activas la pausa, Tiempo de uso de Apple te permite elegir qué aplicaciones quieres poner en pausa. iOS proporciona identificadores que ocultan la identidad de esas aplicaciones. Primero la Palabra no recibe su contenido ni lleva un registro del uso que haces de ellas.",
        "La aplicación y sus extensiones comparten en tu dispositivo la selección, los horarios, el idioma y el estado de cada franja horaria. Así pueden mostrar o retirar la pausa y abrir el lector cuando lo pidas. Este espacio compartido queda excluido de las copias de seguridad. Puedes revocar el permiso en los ajustes de Tiempo de uso.",
      ],
      android: [
        "Pausa de aplicaciones en Android",
        "Para mostrar el selector, Primero la Palabra consulta en tu dispositivo qué aplicaciones puedes abrir. Guarda los identificadores de las que eliges. Durante las sesiones que inicias, el acceso a los datos de uso permite detectar cuándo una aplicación pasa a primer plano y comprobar si la has seleccionado.",
        "El permiso para mostrarse sobre otras aplicaciones permite ofrecerte la opción de leer o usar el acceso de emergencia. El servicio no conserva un historial del uso de otras aplicaciones ni lee tu pantalla o lo que escribes. No envía ninguno de estos eventos a Yoshimyra.",
        "Puedes detener la sesión desde la aplicación o desde su notificación cuando esté visible. Puedes revocar ambos permisos en el apartado de acceso especial de aplicaciones de los ajustes de Android. Tras reiniciar el dispositivo, la aplicación puede volver a programar un recordatorio. Para reactivar la pausa, debes iniciarla de nuevo.",
      ],
      sharing: [
        "Recordatorios, copias y contenido compartido",
        "Los recordatorios se programan en tu dispositivo. Puedes desactivarlos en la aplicación y controlar si aparecen en la pantalla de bloqueo desde los ajustes del sistema.",
        "Al copiar un versículo, el texto, la referencia, la edición y los créditos, si los hay, pasan al portapapeles del sistema. Desde Ayuda también puedes copiar o compartir un informe de diagnóstico. Incluye la versión de la aplicación, el sistema operativo, el estado de la pausa y, según la plataforma, el idioma, la edición o el número de ediciones. No contiene los pasajes que has leído ni la lista de aplicaciones elegidas.",
        "El portapapeles, los destinatarios y los servicios que elijas para compartir contenido pueden conservar esas copias. Cuando abres un enlace, por ejemplo a una fuente bíblica o a esta política, tu navegador se conecta al sitio web correspondiente. Se aplican las normas de privacidad de ese sitio.",
      ],
      deletion: [
        "Conservación y eliminación de datos",
        "Tus datos de lectura permanecen en el dispositivo hasta que los borres. Al detener la pausa, se conserva tu selección. Para restablecer la aplicación, ve a Ajustes → Borrar mis datos y confirma la acción. Se detendrá la pausa, se cancelarán los recordatorios y se borrarán tus datos locales. Si la operación falla, revoca los permisos en los ajustes del sistema y vuelve a intentarlo. También puedes desinstalar la aplicación.",
        "Las copias de seguridad de tu iPhone o iPad pueden incluir tus datos de lectura y preferencias. En Android, la aplicación excluye sus preferencias de las copias de seguridad y de las transferencias del sistema. Borrar los datos locales no elimina las copias de seguridad anteriores ni las copias que ya hayas compartido. Puedes gestionarlas a través del servicio correspondiente.",
      ],
      contact: [
        "Preguntas y solicitudes",
        "Escribe a Yoshimyra SARL si tienes preguntas o quieres solicitar el acceso a tus datos, su rectificación o su eliminación. Si nos escribes, utilizamos tu dirección de correo electrónico, tu mensaje y los archivos que decidas adjuntar para atender tu solicitud. Evita incluir datos personales innecesarios. No podemos consultar ni borrar a distancia tu historial de lectura local.",
        "Publicaremos aquí los cambios de esta política junto con la fecha de actualización.",
      ],
    },
  },
} satisfies Record<Language, Policy>;
