import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { User } from '../../types/user';
import { toast } from 'ngx-sonner';
import { Message } from '../../types/message';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class PresenceService {
  private hubUrl = environment.hubUrl;
  public hubConnection?: HubConnection;
  private route = inject(Router)
  onlineUsers = signal<string[]>([])

  createHubConnection(user: User) {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.hubUrl + 'presence', {
        accessTokenFactory: () => user.token,
      })
      .withAutomaticReconnect()
      .build();

      this.hubConnection.start()
        .catch(err => console.log(err))

        this.hubConnection.on("UserOnline",userId => {
          this.onlineUsers.update(users => [...users,userId])
        })

        this.hubConnection.on("UserOffline",userId => {
          this.onlineUsers.update(users => users.filter(u => u !== userId))
        })

        this.hubConnection.on("GetOnlineUsers",userIds => {
          this.onlineUsers.set(userIds)
        })

        this.hubConnection.on("NewMessageReceived",(message:Message) => {
          toast.info(`New notification`,{
            description: `${message.senderDisplayName} has sent you a message!`,
            action: {
              label: "View message",
              onClick: () => this.route.navigateByUrl(`members/${message.senderId}/messages`)
            }, 
            duration: 5000
          })
        })
  }


  stopHubConnection(){
    if(this.hubConnection?.state === HubConnectionState.Connected){
      this.hubConnection.stop().catch(err => console.log(err))
    }
  }
}
