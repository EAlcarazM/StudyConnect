import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBackOutline, documentTextOutline, createOutline, trashOutline, calendarOutline } from 'ionicons/icons';
import { GroupService, Note } from '../../services/group';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.page.html',
  styleUrls: ['./notes.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule]
})
export class NotesPage implements OnInit {
  notes: Note[] = [];
  groupId: string = '';
  noteTitle: string = '';
  noteContent: string = '';

  constructor(
    private route: ActivatedRoute,
    private groupService: GroupService,
    private alertCtrl: AlertController
  ) {
    addIcons({ arrowBackOutline, documentTextOutline, createOutline, trashOutline, calendarOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('groupId');
    if (id) {
      this.groupId = id;
      this.refreshNotes();
    }
  }

  refreshNotes() {
    this.notes = this.groupService.getNotesByGroup(this.groupId);
  }

  saveNote() {
    if (this.noteTitle.trim() !== '' && this.noteContent.trim() !== '') {
      this.groupService.createNote(this.groupId, this.noteTitle, this.noteContent);
      this.noteTitle = '';
      this.noteContent = '';
      this.refreshNotes();
    }
  }

  async editNote(note: Note) {
    const alert = await this.alertCtrl.create({
      header: 'Modificar Nota',
      inputs: [
        { name: 'title', type: 'text', value: note.title, placeholder: 'Título' },
        { name: 'content', type: 'textarea', value: note.content, placeholder: 'Contenido del bloque...' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar Cambios',
          handler: (data) => {
            if (data.title.trim() !== '' && data.content.trim() !== '') {
              this.groupService.updateNote(note.id, data.title, data.content);
              this.refreshNotes(); // Sincroniza al instante
            }
          }
        }
      ]
    });
    await alert.present();
  }

  deleteNote(id: string) {
    this.groupService.deleteNote(id);
    this.refreshNotes();
  }
}