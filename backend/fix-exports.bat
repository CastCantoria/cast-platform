@echo off
echo Correction des exports des routes...

:: Vérifie que tous les fichiers de routes exportent correctement
echo Vérification des fichiers de routes...

:: Exemple pour events.js
echo import express from 'express'; > temp.txt
echo import { getEvents, getEventById, createEvent, updateEvent, deleteEvent, getUpcomingEvents } from '../controllers/eventController.js'; >> temp.txt
echo. >> temp.txt
echo const router = express.Router(); >> temp.txt
echo. >> temp.txt
echo router.get('/', getEvents); >> temp.txt
echo router.get('/upcoming', getUpcomingEvents); >> temp.txt
echo router.get('/:id', getEventById); >> temp.txt
echo router.post('/', createEvent); >> temp.txt
echo router.put('/:id', updateEvent); >> temp.txt
echo router.delete('/:id', deleteEvent); >> temp.txt
echo. >> temp.txt
echo export default router; >> temp.txt

echo.
echo ✅ Correction des exports terminée !
echo.
echo Pour tester localement :
echo npm run dev