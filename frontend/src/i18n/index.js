const translations = {
  en: {
    // Navbar
    'nav.dashboard': 'Dashboard',
    'nav.tasks': 'Tasks',
    'nav.newTask': 'New task',

    // Dashboard page
    'dashboard.overview': 'Overview',
    'dashboard.recentTasks': 'Recent tasks',
    'dashboard.viewAll': 'View all',
    'dashboard.noTasks': 'No tasks yet.',
    'dashboard.loadError': 'Failed to load dashboard data.',

    // Dashboard cards
    'cards.total': 'Total',
    'cards.todo': 'To Do',
    'cards.inProgress': 'In Progress',
    'cards.done': 'Done',
    'cards.highPriority': 'High Priority',
    'cards.dueSoon': 'Due This Week',

    // Task list
    'list.title': 'Tasks',
    'list.searchPlaceholder': 'Search tasks…',
    'list.allStatuses': 'All statuses',
    'list.allPriorities': 'All priorities',
    'list.sortByCreated': 'Sort by date created',
    'list.sortByDueDate': 'Sort by due date',
    'list.sortByPriority': 'Sort by priority',
    'list.sortByTitle': 'Sort by title',
    'list.descending': 'Descending',
    'list.ascending': 'Ascending',
    'list.loadError': 'Failed to load tasks.',

    // Task table
    'table.title': 'Title',
    'table.status': 'Status',
    'table.priority': 'Priority',
    'table.dueDate': 'Due Date',
    'table.actions': 'Actions',
    'table.edit': 'Edit',
    'table.delete': 'Delete',
    'table.empty': 'No tasks found.',

    // Confirm dialog
    'confirm.deleteMessage': 'Delete this task? This cannot be undone.',
    'confirm.cancel': 'Cancel',
    'confirm.delete': 'Delete',

    // Task form
    'form.title': 'Title',
    'form.description': 'Description',
    'form.status': 'Status',
    'form.priority': 'Priority',
    'form.dueDate': 'Due Date',
    'form.save': 'Save',
    'form.saving': 'Saving…',
    'form.cancel': 'Cancel',
    'form.titleRequired': 'Title is required',
    'form.titleTooLong': 'Title cannot exceed 150 characters',
    'form.descriptionTooLong': 'Description cannot exceed 1000 characters',

    // Create task
    'create.heading': 'New task',
    'create.submit': 'Create task',
    'create.breadcrumb': 'New task',
    'create.error': 'Failed to create task.',

    // Edit task
    'edit.heading': 'Edit task',
    'edit.submit': 'Save changes',
    'edit.breadcrumb': 'Edit',
    'edit.error': 'Failed to update task.',

    // Task detail
    'detail.edit': 'Edit',
    'detail.delete': 'Delete',
    'detail.status': 'Status',
    'detail.priority': 'Priority',
    'detail.dueDate': 'Due date',
    'detail.createdAt': 'Created',
    'detail.notFound': 'Task not found.',

    // Common
    'common.loading': 'Loading…',
    'common.notFound': 'Task not found.',
    'common.dashes': '—',

    // Status labels
    'status.TODO': 'To Do',
    'status.IN_PROGRESS': 'In Progress',
    'status.DONE': 'Done',

    // Priority labels
    'priority.LOW': 'Low',
    'priority.MEDIUM': 'Medium',
    'priority.HIGH': 'High',
  },

  it: {
    // Navbar
    'nav.dashboard': 'Dashboard',
    'nav.tasks': 'Attività',
    'nav.newTask': 'Nuova attività',

    // Dashboard page
    'dashboard.overview': 'Riepilogo',
    'dashboard.recentTasks': 'Attività recenti',
    'dashboard.viewAll': 'Vedi tutte',
    'dashboard.noTasks': 'Nessuna attività.',
    'dashboard.loadError': 'Impossibile caricare la dashboard.',

    // Dashboard cards
    'cards.total': 'Totale',
    'cards.todo': 'Da fare',
    'cards.inProgress': 'In corso',
    'cards.done': 'Completate',
    'cards.highPriority': 'Alta priorità',
    'cards.dueSoon': 'In scadenza',

    // Task list
    'list.title': 'Attività',
    'list.searchPlaceholder': 'Cerca attività…',
    'list.allStatuses': 'Tutti gli stati',
    'list.allPriorities': 'Tutte le priorità',
    'list.sortByCreated': 'Ordina per data',
    'list.sortByDueDate': 'Ordina per scadenza',
    'list.sortByPriority': 'Ordina per priorità',
    'list.sortByTitle': 'Ordina per titolo',
    'list.descending': 'Decrescente',
    'list.ascending': 'Crescente',
    'list.loadError': 'Impossibile caricare le attività.',

    // Task table
    'table.title': 'Titolo',
    'table.status': 'Stato',
    'table.priority': 'Priorità',
    'table.dueDate': 'Scadenza',
    'table.actions': 'Azioni',
    'table.edit': 'Modifica',
    'table.delete': 'Elimina',
    'table.empty': 'Nessuna attività trovata.',

    // Confirm dialog
    'confirm.deleteMessage': "Eliminare questa attività? L'operazione non è reversibile.",
    'confirm.cancel': 'Annulla',
    'confirm.delete': 'Elimina',

    // Task form
    'form.title': 'Titolo',
    'form.description': 'Descrizione',
    'form.status': 'Stato',
    'form.priority': 'Priorità',
    'form.dueDate': 'Scadenza',
    'form.save': 'Salva',
    'form.saving': 'Salvataggio…',
    'form.cancel': 'Annulla',
    'form.titleRequired': 'Il titolo è obbligatorio',
    'form.titleTooLong': 'Il titolo non può superare 150 caratteri',
    'form.descriptionTooLong': 'La descrizione non può superare 1000 caratteri',

    // Create task
    'create.heading': 'Nuova attività',
    'create.submit': 'Crea attività',
    'create.breadcrumb': 'Nuova attività',
    'create.error': "Impossibile creare l'attività.",

    // Edit task
    'edit.heading': 'Modifica attività',
    'edit.submit': 'Salva modifiche',
    'edit.breadcrumb': 'Modifica',
    'edit.error': "Impossibile aggiornare l'attività.",

    // Task detail
    'detail.edit': 'Modifica',
    'detail.delete': 'Elimina',
    'detail.status': 'Stato',
    'detail.priority': 'Priorità',
    'detail.dueDate': 'Scadenza',
    'detail.createdAt': 'Creato il',
    'detail.notFound': 'Attività non trovata.',

    // Common
    'common.loading': 'Caricamento…',
    'common.notFound': 'Attività non trovata.',
    'common.dashes': '—',

    // Status labels
    'status.TODO': 'Da fare',
    'status.IN_PROGRESS': 'In corso',
    'status.DONE': 'Completata',

    // Priority labels
    'priority.LOW': 'Bassa',
    'priority.MEDIUM': 'Media',
    'priority.HIGH': 'Alta',
  },
}

export default translations
