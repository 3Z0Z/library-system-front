import { Injectable } from '@angular/core';

import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class SwalService {

  private readonly customSwal = Swal.mixin({
    iconColor: '#fb2c367e',
    customClass: {
      popup: 'swal-popup',
      title: 'swal-title',
      htmlContainer: 'swal-html',
      actions: 'swal-actions',
      confirmButton: 'swal-btn-confirm',
      cancelButton: 'swal-btn-cancel',
      closeButton: 'swal-btn-close'
    },
    backdrop: 'swal-backdrop',
    buttonsStyling: false,
    reverseButtons: true
  });

  private readonly customToast = Swal.mixin({
    toast: true,
    position: 'bottom-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      popup: 'bg-white/30 backdrop-blur-md rounded-2xl border-2 border-white/50 shadow-lg rounded-xl p-4 flex items-center',
      title: 'text-gray-800 font-semibold ml-2',
    },
  });

  public showSuccessPopup(title: string, message: string): void {
    this.customSwal.fire({
      icon: 'success',
      title,
      html: `<p>${message}</p>`,
      showCancelButton: false
    });
  }

  public showErrorPopup(message?: string): void {
    const errorMessage = message != undefined || message != null ? message : 'Servicio no disponible, por favor, intenta más tarde.';
    this.customSwal.fire({
      icon: 'error',
      title: 'Hubo un error',
      html: `<p>${errorMessage}</p>`,
      showCancelButton: false,
      focusConfirm: true
    });
  }

  public showSuccessToast(title: string): void {
    Swal.close();
    this.customToast.fire({
      iconColor: '#22c55e',
      icon: 'success',
      title,
    });
  }

  public showErrorToast(title: string): void {
    Swal.close();
    this.customToast.fire({
      iconColor: '#ef4444',
      icon: 'error',
      title,
    });
  }

  public showLoadingPopup(message: string): void {
    this.customSwal.fire({
      title: message,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showCancelButton: false,
      showConfirmButton: false,
      html: `
        <div class="flex justify-center items-center h-full">
          <img 
            src="assets/svgs/loader.svg" 
            alt="loader"
            class="w-16 h-16"
          />
        </div>
      `
    });
  }

  public closePopUp(): void {
    Swal.close();
  }

  public async showConfirmationPopup(title: string, confirmButtonText: string): Promise<boolean> {
    const result = await this.customSwal.fire({
      title,
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      confirmButtonText,
      cancelButtonText: 'Cancelar',
    });
    return result.isConfirmed;
  }

}
