// Schéma de données pour Firebase Firestore
export const FirestoreSchema = {
  // ==================== COLLECTION USERS ====================
  users: {
    description: "Profils des utilisateurs de l'application",
    fields: {
      uid: {
        type: "string",
        required: true,
        description: "ID Firebase Auth correspondant"
      },
      email: {
        type: "string", 
        required: true,
        description: "Email de l'utilisateur"
      },
      displayName: {
        type: "string",
        required: false,
        description: "Nom d'affichage"
      },
      photoURL: {
        type: "string", 
        required: false,
        description: "URL de la photo de profil"
      },
      role: {
        type: "string",
        required: true,
        enum: ["member", "moderator", "admin"],
        default: "member",
        description: "Rôle dans l'application"
      },
      createdAt: {
        type: "timestamp",
        required: true,
        description: "Date de création du profil"
      },
      updatedAt: {
        type: "timestamp", 
        required: true,
        description: "Date de dernière mise à jour"
      }
    },
    indexes: [
      { fields: ["email"], type: "ASCENDING" },
      { fields: ["role"], type: "ASCENDING" },
      { fields: ["createdAt"], type: "DESCENDING" }
    ]
  },

  // ==================== COLLECTION MEMBERS ====================
  members: {
    description: "Membres de la chorale C.A.S.T. Cantoria",
    fields: {
      name: {
        type: "string",
        required: true,
        description: "Nom complet du membre"
      },
      email: {
        type: "string",
        required: true,
        description: "Email du membre"
      },
      phone: {
        type: "string", 
        required: false,
        description: "Numéro de téléphone"
      },
      role: {
        type: "string",
        required: true,
        enum: ["choriste", "chef_de_choeur", "accompagnateur", "secretaire", "tresorier", "admin"],
        description: "Rôle dans la chorale"
      },
      voice: {
        type: "string",
        required: false,
        enum: ["Soprano", "Alto", "Ténor", "Baryton", "Basse"],
        description: "Type de voix"
      },
      instrument: {
        type: "string",
        required: false,
        description: "Instrument pratiqué"
      },
      status: {
        type: "string",
        required: true,
        enum: ["active", "inactive", "pending"],
        default: "active",
        description: "Statut du membre"
      },
      bio: {
        type: "string",
        required: false,
        description: "Biographie ou notes"
      },
      photoURL: {
        type: "string",
        required: false,
        description: "URL de la photo du membre"
      },
      joinDate: {
        type: "timestamp",
        required: false,
        description: "Date d'arrivée dans la chorale"
      },
      createdAt: {
        type: "timestamp",
        required: true,
        description: "Date de création dans le système"
      },
      createdBy: {
        type: "string",
        required: true,
        description: "UID de l'utilisateur qui a créé le membre"
      },
      updatedAt: {
        type: "timestamp",
        required: true,
        description: "Date de dernière mise à jour"
      }
    },
    indexes: [
      { fields: ["name"], type: "ASCENDING" },
      { fields: ["role"], type: "ASCENDING" },
      { fields: ["voice"], type: "ASCENDING" },
      { fields: ["status"], type: "ASCENDING" },
      { fields: ["createdAt"], type: "DESCENDING" }
    ]
  },

  // ==================== COLLECTION EVENTS ====================
  events: {
    description: "Événements et concerts de la chorale",
    fields: {
      title: {
        type: "string",
        required: true,
        description: "Titre de l'événement"
      },
      description: {
        type: "string",
        required: false,
        description: "Description détaillée"
      },
      date: {
        type: "timestamp",
        required: true,
        description: "Date et heure de l'événement"
      },
      location: {
        type: "string",
        required: false,
        description: "Lieu de l'événement"
      },
      type: {
        type: "string",
        required: true,
        enum: ["concert", "repetition", "reunion", "autre"],
        description: "Type d'événement"
      },
      status: {
        type: "string",
        required: true,
        enum: ["planned", "confirmed", "cancelled", "completed"],
        default: "planned",
        description: "Statut de l'événement"
      },
      imageURL: {
        type: "string",
        required: false,
        description: "URL de l'image de l'événement"
      },
      program: {
        type: "array",
        required: false,
        description: "Liste des œuvres au programme"
      },
      createdAt: {
        type: "timestamp",
        required: true,
        description: "Date de création"
      },
      createdBy: {
        type: "string",
        required: true,
        description: "UID du créateur"
      },
      updatedAt: {
        type: "timestamp",
        required: true,
        description: "Date de mise à jour"
      }
    },
    indexes: [
      { fields: ["date"], type: "ASCENDING" },
      { fields: ["type"], type: "ASCENDING" },
      { fields: ["status"], type: "ASCENDING" },
      { fields: ["createdAt"], type: "DESCENDING" }
    ]
  },

  // ==================== COLLECTION POSTS ====================
  posts: {
    description: "Articles et actualités de la chorale",
    fields: {
      title: {
        type: "string",
        required: true,
        description: "Titre de l'article"
      },
      content: {
        type: "string",
        required: true,
        description: "Contenu de l'article"
      },
      excerpt: {
        type: "string",
        required: false,
        description: "Extrait pour l'aperçu"
      },
      author: {
        type: "string",
        required: true,
        description: "Nom de l'auteur"
      },
      authorId: {
        type: "string",
        required: true,
        description: "UID de l'auteur"
      },
      imageURL: {
        type: "string",
        required: false,
        description: "URL de l'image principale"
      },
      category: {
        type: "string",
        required: true,
        enum: ["actualite", "concert", "repetition", "projet", "divers"],
        description: "Catégorie de l'article"
      },
      tags: {
        type: "array",
        required: false,
        description: "Tags pour la recherche"
      },
      published: {
        type: "boolean",
        required: true,
        default: false,
        description: "Statut de publication"
      },
      publishedAt: {
        type: "timestamp",
        required: false,
        description: "Date de publication"
      },
      createdAt: {
        type: "timestamp",
        required: true,
        description: "Date de création"
      },
      updatedAt: {
        type: "timestamp",
        required: true,
        description: "Date de mise à jour"
      }
    },
    indexes: [
      { fields: ["createdAt"], type: "DESCENDING" },
      { fields: ["category"], type: "ASCENDING" },
      { fields: ["published"], type: "ASCENDING" },
      { fields: ["tags"], type: "ARRAY_CONTAINS" }
    ]
  },

  // ==================== COLLECTION MEDIA ====================
  media: {
    description: "Fichiers multimédias (photos, vidéos, documents)",
    fields: {
      name: {
        type: "string",
        required: true,
        description: "Nom du fichier"
      },
      type: {
        type: "string",
        required: true,
        enum: ["image", "video", "audio", "document"],
        description: "Type de média"
      },
      url: {
        type: "string",
        required: true,
        description: "URL de stockage"
      },
      thumbnailURL: {
        type: "string",
        required: false,
        description: "URL de la miniature"
      },
      size: {
        type: "number",
        required: true,
        description: "Taille en octets"
      },
      description: {
        type: "string",
        required: false,
        description: "Description du média"
      },
      tags: {
        type: "array",
        required: false,
        description: "Tags pour la recherche"
      },
      ownerId: {
        type: "string",
        required: true,
        description: "UID du propriétaire"
      },
      createdAt: {
        type: "timestamp",
        required: true,
        description: "Date de création"
      },
      updatedAt: {
        type: "timestamp",
        required: true,
        description: "Date de mise à jour"
      }
    },
    indexes: [
      { fields: ["type"], type: "ASCENDING" },
      { fields: ["createdAt"], type: "DESCENDING" },
      { fields: ["ownerId"], type: "ASCENDING" },
      { fields: ["tags"], type: "ARRAY_CONTAINS" }
    ]
  },

  // ==================== COLLECTION CONFIG ====================
  config: {
    description: "Configuration de l'application",
    fields: {
      key: {
        type: "string",
        required: true,
        description: "Clé de configuration"
      },
      value: {
        type: "any",
        required: true,
        description: "Valeur de configuration"
      },
      description: {
        type: "string",
        required: false,
        description: "Description de la configuration"
      },
      updatedBy: {
        type: "string",
        required: true,
        description: "UID du dernier modificateur"
      },
      updatedAt: {
        type: "timestamp",
        required: true,
        description: "Date de mise à jour"
      }
    },
    indexes: [
      { fields: ["key"], type: "ASCENDING" }
    ]
  }
};

// Fonctions utilitaires pour valider les données
export const DataValidators = {
  // Valider un document membre
  validateMember: (data) => {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
      errors.push("Le nom est requis et doit faire au moins 2 caractères");
    }
    
    if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
      errors.push("Un email valide est requis");
    }
    
    if (!data.role) {
      errors.push("Le rôle est requis");
    }
    
    if (!data.status) {
      errors.push("Le statut est requis");
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Valider un document événement
  validateEvent: (data) => {
    const errors = [];
    
    if (!data.title || data.title.trim().length < 2) {
      errors.push("Le titre est requis");
    }
    
    if (!data.date) {
      errors.push("La date est requise");
    }
    
    if (!data.type) {
      errors.push("Le type d'événement est requis");
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Valider un document article
  validatePost: (data) => {
    const errors = [];
    
    if (!data.title || data.title.trim().length < 2) {
      errors.push("Le titre est requis");
    }
    
    if (!data.content || data.content.trim().length < 10) {
      errors.push("Le contenu est requis (au moins 10 caractères)");
    }
    
    if (!data.author) {
      errors.push("L'auteur est requis");
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
};

export default FirestoreSchema;