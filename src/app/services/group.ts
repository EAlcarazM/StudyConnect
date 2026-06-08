import { Injectable } from '@angular/core';

export interface Group {
  id: string;
  name: string;
  description: string;
  members: string[]; // Lista de nombres de integrantes
}

export interface Note {
  id: string;
  groupId: string;
  title: string;
  content: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private groups: Group[] = [];
  private notes: Note[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const storedGroups = localStorage.getItem('studyconnect_groups');
    const storedNotes = localStorage.getItem('studyconnect_notes');
    if (storedGroups) this.groups = JSON.parse(storedGroups);
    if (storedNotes) this.notes = JSON.parse(storedNotes);
  }

  private saveToStorage() {
    localStorage.setItem('studyconnect_groups', JSON.stringify(this.groups));
    localStorage.setItem('studyconnect_notes', JSON.stringify(this.notes));
  }

  getGroups(): Group[] {
    return this.groups;
  }

  getGroupById(id: string): Group | undefined {
    return this.groups.find(g => g.id === id);
  }

  createGroup(name: string, description: string) {
    const newGroup: Group = {
      id: Date.now().toString(),
      name,
      description,
      members: []
    };
    this.groups.push(newGroup);
    this.saveToStorage();
  }

  updateGroup(id: string, name: string, description: string) {
    const index = this.groups.findIndex(g => g.id === id);
    if (index !== -1) {
      this.groups[index].name = name;
      this.groups[index].description = description;
      this.saveToStorage();
    }
  }

  deleteGroup(id: string) {
    this.groups = this.groups.filter(g => g.id !== id);
    this.notes = this.notes.filter(n => n.groupId !== id);
    this.saveToStorage();
  }

  // --- INTEGRANTES CRUD ---
  addMember(groupId: string, memberName: string) {
    const group = this.groups.find(g => g.id === groupId);
    if (group && !group.members.includes(memberName)) {
      group.members.push(memberName);
      this.saveToStorage();
    }
  }

  updateMember(groupId: string, oldName: string, newName: string) {
    const group = this.groups.find(g => g.id === groupId);
    if (group) {
      const idx = group.members.indexOf(oldName);
      if (idx !== -1 && !group.members.includes(newName)) {
        group.members[idx] = newName;
        this.saveToStorage();
      }
    }
  }

  deleteMember(groupId: string, memberName: string) {
    const group = this.groups.find(g => g.id === groupId);
    if (group) {
      group.members = group.members.filter(m => m !== memberName);
      this.saveToStorage();
    }
  }

  // --- APUNTES CRUD ---
  getNotesByGroup(groupId: string): Note[] {
    return this.notes.filter(n => n.groupId === groupId);
  }

  createNote(groupId: string, title: string, content: string) {
    const newNote: Note = {
      id: Date.now().toString(),
      groupId,
      title,
      content,
      date: new Date().toLocaleDateString()
    };
    this.notes.push(newNote);
    this.saveToStorage();
  }

  updateNote(id: string, title: string, content: string) {
    const index = this.notes.findIndex(n => n.id === id);
    if (index !== -1) {
      this.notes[index].title = title;
      this.notes[index].content = content;
      this.saveToStorage();
    }
  }

  deleteNote(id: string) {
    this.notes = this.notes.filter(n => n.id !== id);
    this.saveToStorage();
  }
}