import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  computed,
  effect,
  signal,
} from '@angular/core';
import { ModalService } from '../../../core/services/modal.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';

@Component({
  selector: 'app-video-modal',
  standalone: true,
  imports: [TranslatePipe, SafeUrlPipe],
  templateUrl: './video-modal.component.html',
  styleUrl: './video-modal.component.css',
})
export class VideoModalComponent implements OnDestroy {
  @ViewChild('videoPlayer') videoPlayerRef?: ElementRef<HTMLVideoElement>;

  readonly isLoading = signal<boolean>(false);
  readonly iframeRenderKey = signal<number>(0);

  private readonly activeVideo = computed(() => {
    const project = this.modal.videoProject();
    if (!project?.videos?.length) return null;
    const idx = Math.max(
      0,
      Math.min(this.modal.videoIndex(), project.videos.length - 1)
    );
    return project.videos[idx];
  });

  readonly driveEmbedUrl = computed(() => {
    const video = this.activeVideo();
    return video ? this.getGoogleDriveEmbedUrl(video.src) : null;
  });

  readonly activeVideoUrl = computed(() => this.activeVideo()?.src ?? null);

  readonly directVideoSrc = computed(() => {
    const video = this.activeVideo();
    if (!video || this.driveEmbedUrl()) return null;
    return encodeURI(video.src);
  });

  private loaderTimer: ReturnType<typeof setTimeout> | null = null;
  private settleTimer: ReturnType<typeof setTimeout> | null = null;
  private resizeTimer: ReturnType<typeof setTimeout> | null = null;
  private lastWindowWidth =
    typeof window !== 'undefined' ? window.innerWidth : 0;

  constructor(public readonly modal: ModalService) {
    effect(() => {
      const embed = this.driveEmbedUrl();
      const direct = this.directVideoSrc();
      // Track iframeRenderKey so remounting on resize resets loader properly
      this.iframeRenderKey();

      if (!embed && !direct) {
        this.setLoading(false);
        this.stopNativePlayer();
        return;
      }

      this.setLoading(true);

      if (embed) {
        this.stopNativePlayer();
        // Safety fallback in case iframe load event is delayed or blocked
        this.loaderTimer = setTimeout(() => this.setLoading(false), 12000);
      } else if (direct) {
        setTimeout(() => {
          const player = this.videoPlayerRef?.nativeElement;
          if (!player) return;
          player.muted = true;
          player.defaultMuted = true;
          player.load();
          player.play().catch(() => {});
        });
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modal.isVideoOpen()) {
      this.close();
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (typeof window === 'undefined') return;
    if (!this.modal.isVideoOpen() || !this.driveEmbedUrl()) return;

    const currentWidth = window.innerWidth;
    if (Math.abs(currentWidth - this.lastWindowWidth) < 20) return;

    this.lastWindowWidth = currentWidth;
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer);
    }

    // Remount Google Drive iframe so its internal player recalculates dimensions
    this.resizeTimer = setTimeout(() => {
      this.iframeRenderKey.update((k) => k + 1);
    }, 250);
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  selectTab(index: number): void {
    this.modal.setVideoIndex(index);
  }

  onIframeLoad(): void {
    if (this.modal.isVideoOpen() && this.driveEmbedUrl()) {
      // Allow Google Drive's internal player UI a brief moment to paint before hiding the loader
      this.clearTimers();
      this.settleTimer = setTimeout(() => this.isLoading.set(false), 900);
    }
  }

  onVideoLoading(): void {
    if (this.directVideoSrc()) {
      this.setLoading(true);
    }
  }

  onVideoReady(): void {
    this.setLoading(false);
  }

  close(): void {
    this.setLoading(false);
    this.stopNativePlayer();
    this.modal.closeVideo();
  }

  private stopNativePlayer(): void {
    const player = this.videoPlayerRef?.nativeElement;
    if (!player) return;
    player.pause();
    player.removeAttribute('src');
    player.load();
  }

  private setLoading(loading: boolean): void {
    this.clearTimers();
    this.isLoading.set(loading);
  }

  private clearTimers(): void {
    if (this.loaderTimer) {
      clearTimeout(this.loaderTimer);
      this.loaderTimer = null;
    }
    if (this.settleTimer) {
      clearTimeout(this.settleTimer);
      this.settleTimer = null;
    }
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = null;
    }
  }

  private getGoogleDriveEmbedUrl(url: string): string | null {
    const match = String(url || '').match(
      /drive\.google\.com\/file\/d\/([^/?#]+)/i
    );
    return match ? `https://drive.google.com/file/d/${match[1]}/preview` : null;
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }
}