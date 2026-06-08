import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { createOutline, trashOutline, peopleOutline, documentTextOutline, folderOutline, bookOutline, sparklesOutline } from 'ionicons/icons';
import { GroupService, Group } from '../../services/group';

@Component({
  selector: 'app-groups',
  templateUrl: './groups.page.html',
  styleUrls: ['./groups.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule]
})
export class GroupsPage implements OnInit {
  groups: Group[] = [];
  newGroupName: string = '';
  newGroupDesc: string = '';

  constructor(
    private groupService: GroupService,
    private alertCtrl: AlertController
  ) {
    addIcons({ createOutline, trashOutline, peopleOutline, documentTextOutline, folderOutline, bookOutline });
  }

  ngOnInit() {
    this.refreshGroups();
  }

  // Esto asegura que al volver de "integrantes", el número se actualice solo
  ionViewWillEnter() {
    this.refreshGroups();
  }

  refreshGroups() {
    this.groups = this.groupService.getGroups();
  }

  saveGroup() {
    if (this.newGroupName.trim() !== '') {
      this.groupService.createGroup(this.newGroupName, this.newGroupDesc);
      this.newGroupName = '';
      this.newGroupDesc = '';
      this.refreshGroups();
    }
  }

  async editGroup(group: Group) {
    const alert = await this.alertCtrl.create({
      header: 'Modificar Grupo',
      cssClass: 'custom-alert',
      inputs: [
        { name: 'name', type: 'text', value: group.name, placeholder: 'Nombre' },
        { name: 'description', type: 'text', value: group.description, placeholder: 'Descripción' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Actualizar',
          handler: (data) => {
            if (data.name.trim() !== '') {
              this.groupService.updateGroup(group.id, data.name, data.description);
              this.refreshGroups();
            }
          }
        }
      ]
    });
    await alert.present();
  }

  removeGroup(id: string) {
    this.groupService.deleteGroup(id);
    this.refreshGroups();
  }
}