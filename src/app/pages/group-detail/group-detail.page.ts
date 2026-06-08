import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBackOutline, personAddOutline, createOutline, trashOutline, personCircleOutline } from 'ionicons/icons';
import { GroupService, Group } from '../../services/group';

@Component({
  selector: 'app-group-detail',
  templateUrl: './group-detail.page.html',
  styleUrls: ['./group-detail.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule]
})
export class GroupDetailPage implements OnInit {
  group: Group | undefined;
  newMemberName: string = '';

  constructor(
    private route: ActivatedRoute,
    private groupService: GroupService,
    private alertCtrl: AlertController
  ) {
    addIcons({ arrowBackOutline, personAddOutline, createOutline, trashOutline, personCircleOutline });
  }

  ngOnInit() {
    this.loadGroup();
  }

  loadGroup() {
    const groupId = this.route.snapshot.paramMap.get('id');
    if (groupId) {
      this.group = this.groupService.getGroupById(groupId);
    }
  }

  addMember() {
    if (this.group && this.newMemberName.trim() !== '') {
      this.groupService.addMember(this.group.id, this.newMemberName.trim());
      this.newMemberName = '';
      this.loadGroup(); // Recarga la lista local al instante
    }
  }

  async editMember(memberName: string) {
    const alert = await this.alertCtrl.create({
      header: 'Editar Integrante',
      inputs: [
        { name: 'name', type: 'text', value: memberName, placeholder: 'Nombre del alumno' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            if (data.name.trim() !== '' && this.group) {
              this.groupService.updateMember(this.group.id, memberName, data.name.trim());
              this.loadGroup();
            }
          }
        }
      ]
    });
    await alert.present();
  }

  deleteMember(memberName: string) {
    if (this.group) {
      this.groupService.deleteMember(this.group.id, memberName);
      this.loadGroup();
    }
  }
}