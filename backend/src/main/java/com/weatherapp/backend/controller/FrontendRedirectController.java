package com.weatherapp.backend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class FrontendRedirectController {

	private final String frontendUrl;

	public FrontendRedirectController(@Value("${app.frontend-url}") String frontendUrl) {
		this.frontendUrl = frontendUrl;
	}

	@GetMapping("/")
	public ResponseEntity<Void> redirectToFrontend() {
		return ResponseEntity.status(HttpStatus.FOUND)
			.header(HttpHeaders.LOCATION, frontendUrl)
			.build();
	}
}
